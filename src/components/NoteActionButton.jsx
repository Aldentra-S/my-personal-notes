import React from 'react';

function NoteActionButton({ variant, onClick, children, ...rest }) {
  return (
    <button
      type="button"
      className={`note-item__${variant}-button`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
export default NoteActionButton;
