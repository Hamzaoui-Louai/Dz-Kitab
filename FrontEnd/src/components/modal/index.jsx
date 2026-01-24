import React from "react";
import ReactDOM from "react-dom";

const Modal = ({ children, isOpen, onClose }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0  items-center justify-center bg-black/40 flex  z-50"
      onClick={onClose}
    >
      <div className="m-6">{children}</div>
    </div>,
    document.body,
  );
};

export default Modal;
