import React, { useState } from "react";

const SearchModal = ({ open, children, onClose }) => {
  if (!open) return null;

  return (
    <div>
      <div className="button" onClick={onClose}>close</div>
      <div>{children}</div>
    </div>
  );
};

export default SearchModal;
