import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  endBefore,
  get,
  limitToLast,
  onChildAdded,
  orderByKey,
  push,
  query,
  ref,
  serverTimestamp,
} from "firebase/database";
import { rtdb } from "../firebase";
import { useAuth } from "../AuthContext";

const PAGE = 30; // messages loaded at a time

const messagesRef = ref(rtdb, "messages");

// Keep messages unique and in time order (push keys sort by time).
function merge(prev, incoming) {
  const map = new Map(prev.map((m) => [m.id, m]));
  incoming.forEach((m) => map.set(m.id, m));
  return [...map.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export default function Chat() {
  const { username, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);

  const listRef = useRef(null);
  const stickToBottom = useRef(true); // follow new messages only if already at the bottom
  const heightBeforePrepend = useRef(null); // keeps the scroll position when older messages load

  useEffect(() => {
    if (!username) return;

    // Is there anything older than the first 30?
    get(query(messagesRef, orderByKey(), limitToLast(PAGE + 1)))
      .then((snap) => setHasMore(snap.numChildren() > PAGE))
      .catch(() => {});

    // Last 30 messages now, then every new message live.
    return onChildAdded(
      query(messagesRef, orderByKey(), limitToLast(PAGE)),
      (snap) => {
        setError("");
        setMessages((prev) => merge(prev, [{ id: snap.key, ...snap.val() }]));
      },
      () => setError("Can't load messages. Check your connection and the database rules.")
    );
  }, [username]);

  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (heightBeforePrepend.current !== null) {
      el.scrollTop = el.scrollHeight - heightBeforePrepend.current;
      heightBeforePrepend.current = null;
    } else if (stickToBottom.current) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  if (!username) return <Navigate to="/" replace />; // protected: login required

  async function loadOlder() {
    if (loadingOlder || !hasMore || messages.length === 0) return;
    setLoadingOlder(true);
    try {
      const snap = await get(
        query(messagesRef, orderByKey(), endBefore(messages[0].id), limitToLast(PAGE))
      );
      const older = [];
      snap.forEach((child) => {
        older.push({ id: child.key, ...child.val() });
      });
      if (older.length < PAGE) setHasMore(false);
      if (older.length) {
        heightBeforePrepend.current = listRef.current.scrollHeight;
        setMessages((prev) => merge(prev, older));
      }
    } catch {
      setError("Couldn't load older messages. Try again.");
    }
    setLoadingOlder(false);
  }

  function handleScroll(e) {
    const el = e.currentTarget;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    if (el.scrollTop < 60) loadOlder(); // scrolled to the top
  }

  async function send(e) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setText("");
    stickToBottom.current = true;
    try {
      await push(messagesRef, {
        text: clean,
        username,
        createdAt: serverTimestamp(),
      });
    } catch {
      setText(clean);
      setError("Message not sent. Try again.");
    }
  }

  return (
    <div className="chat">
      <header className="chat-head">
        <Link to="/" className="back">
          ‹ Subjects
        </Link>
        <h1>Study 12th – Group Chat</h1>
        <button className="link-btn" onClick={logout}>
          Log out
        </button>
      </header>

      <ul className="messages" ref={listRef} onScroll={handleScroll} aria-live="polite">
        {hasMore && (
          <li className="older">
            <button className="link-btn" onClick={loadOlder} disabled={loadingOlder}>
              {loadingOlder ? "Loading…" : "Load older messages"}
            </button>
          </li>
        )}
        {messages.length === 0 && !error && <li className="empty">No messages yet. Say hello.</li>}
        {messages.map((m) => {
          const mine = m.username === username;
          const time =
            typeof m.createdAt === "number"
              ? new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
              : "";
          return (
            <li key={m.id} className={mine ? "msg mine" : "msg"}>
              {!mine && <b>{m.username}</b>}
              <p>{m.text}</p>
              <time>{time}</time>
            </li>
          );
        })}
      </ul>

      {error && (
        <p className="error chat-error" role="alert">
          {error}
        </p>
      )}

      <form className="composer" onSubmit={send}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          maxLength={500}
          aria-label="Message"
        />
        <button className="btn" disabled={!text.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
