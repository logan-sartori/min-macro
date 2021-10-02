import React, { useState } from "react";
import ReactDOM from "react-dom";

const Modal = ({ open, title, children, onClose }) => {
  if (!open) return null;

  return ReactDOM.createPortal(
    <>
    <div className="modal-background fade" />
    <div className="modal fade">
      <div className="modal-header">
        <div className="title">{title}</div>
        <div className="button-container">
          <div className="button" onClick={onClose}>x</div>
        </div>
      </div>
      <div className="modal-content">{children}</div> 
    </div>
    </>,
    document.getElementById('portal') 
  );
};

export default Modal;
