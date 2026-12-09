import { useEffect, useRef, useState } from "react";
import Icon, { ICON_PATHS } from "./Icon.jsx";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setMessage("");
    setSent(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="chat">
      {open && (
        <div className="chat__box">
          <div className="chat__head">
            <div className="chat__head-left">
              <span className="dot dot--sage" />
              <div>
                <p className="chat__title">Nisha Care Desk</p>
                <p className="chat__sub">Typically replies within 10 mins</p>
              </div>
            </div>
            <button
              type="button"
              className="chat__close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <Icon d={ICON_PATHS.close} size={20} />
            </button>
          </div>

          <div className="chat__body">
            <div className="chat__bubble">
              Namaste! Have a question about a chronic condition, medicine
              courier, or booking a consultation with Dr. Nisha?
            </div>
            <form className="chat__form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="chat__input"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question here..."
                aria-label="Your question"
              />
              <button type="submit" className="chat__send">
                Send Quick Inquiry
              </button>
            </form>
            {sent && (
              <div role="status" className="chat__sent">
                Message received! Our care coordinator will reply shortly.
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        className="chat__trigger"
        aria-label="Quick Care Inquiry"
        onClick={() => setOpen((o) => !o)}
      >
        <Icon d={ICON_PATHS.chat} size={24} />
        <span className="chat__label">Ask Care Desk</span>
      </button>
    </div>
  );
}
