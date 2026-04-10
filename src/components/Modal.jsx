export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;

  return (
    <div
      className="modal"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="panel">
        <div className="bar">
          <div className="barTitle">{title}</div>
          <button className="btn" onClick={onClose}>
            Stäng
          </button>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
