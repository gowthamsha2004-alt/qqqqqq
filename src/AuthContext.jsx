import { createContext, useContext, useState } from "react";
import { get, ref, serverTimestamp, set } from "firebase/database";
import { rtdb } from "./firebase";
import { REGISTRATION_CODE } from "./data";

const AuthContext = createContext(null);

// The login is kept for the browser session only, so closing the site and
// opening it again always starts at the subjects, never inside the chat.
const SESSION_KEY = "study12th-user";

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function fail(code) {
  const err = new Error(code);
  err.code = code;
  throw err;
}

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(() => sessionStorage.getItem(SESSION_KEY) || "");

  function startSession(name) {
    sessionStorage.setItem(SESSION_KEY, name);
    setUsername(name);
  }

  async function register(name, password, code) {
    if (code.trim() !== REGISTRATION_CODE) fail("bad-code");

    const userRef = ref(rtdb, `users/${name}`);
    if ((await get(userRef)).exists()) fail("taken");

    await set(userRef, {
      passwordHash: await sha256(`${name}:${password}`),
      createdAt: serverTimestamp(),
    });
    startSession(name);
  }

  async function login(name, password) {
    const snap = await get(ref(rtdb, `users/${name}`));
    if (!snap.exists()) fail("no-user");
    if (snap.val().passwordHash !== (await sha256(`${name}:${password}`))) fail("wrong-password");
    startSession(name);
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    setUsername("");
  }

  return (
    <AuthContext.Provider value={{ username, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
