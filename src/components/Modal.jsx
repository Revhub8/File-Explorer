import React, { useState, useEffect, useRef } from 'react';

// Modal handles three modes:
//   'input'   — for create file, create folder, rename (shows a text input)
//   'confirm' — for delete (shows confirm/cancel buttons)

function Modal({ modal, onConfirm, onCancel }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  // Pre-fill the input when renaming
  useEffect(() => {
    if (modal?.mode === 'input') {
      setValue(modal.initialValue || '');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [modal]);

  if (!modal) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (modal.mode === 'input') {
      if (!value.trim()) return;
      onConfirm(value.trim());
    } else {
      onConfirm();
    }
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onCancel();
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-box">
        <div className="modal-header">
          <span className="modal-title">{modal.title}</span>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          {modal.message && (
            <p className="modal-message">{modal.message}</p>
          )}

          {modal.mode === 'input' && (
            <input
              ref={inputRef}
              className="modal-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={modal.placeholder || 'Enter name...'}
              autoComplete="off"
              spellCheck="false"
            />
          )}

          <div className="modal-actions">
            <button type="button" className="modal-btn modal-btn--cancel" onClick={onCancel}>
              Cancel
            </button>
            <button
              type="submit"
              className={`modal-btn ${modal.mode === 'confirm' ? 'modal-btn--danger' : 'modal-btn--primary'}`}
              disabled={modal.mode === 'input' && !value.trim()}
            >
              {modal.confirmLabel || 'OK'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
