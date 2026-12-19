import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HOLD_MS } from "../data";

// "Powered by Master Study"
//  - click: opens a popup
//  - press and hold the word "Master" for 3 seconds: opens register / log in
export default function Footer() {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const navigate = useNavigate();

  const startHold = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setOpen(false);
      navigate("/register");
    }, HOLD_MS);
  };
  const cancelHold = () => clearTimeout(timer.current);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <footer className="site-footer">
        <button type="button" className="powered" onClick={() => setOpen(true)}>
          Powered by{" "}
          <span
            className="master"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            onContextMenu={(e) => e.preventDefault()}
          >
            Master
          </span>{" "}
          Study
        </button>
      </footer>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="about-title">Master Study</h2>
            <p>Study material for 12th standard students.</p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setOpen(false);
                  navigate("/register");
                }}
              >
                Register
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setOpen(false)} autoFocus>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
