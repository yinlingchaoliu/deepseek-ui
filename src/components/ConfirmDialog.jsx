import React from 'react';

const ConfirmDialog = ({ isOpen, onCancel, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="confirm-dialog-overlay">
      <div className="confirm-dialog">
        <h3 className="confirm-dialog-title">{title}</h3>
        <p className="confirm-dialog-message">{message}</p>
        <div className="confirm-dialog-actions">
          <button className="confirm-dialog-cancel" onClick={onCancel}>
            取消
          </button>
          <button className="confirm-dialog-confirm" onClick={onConfirm}>
            删除
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;