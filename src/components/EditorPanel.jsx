import React from 'react';

// EditorPanel shows the content of the currently open file.
// If no file is open, it shows a welcome placeholder.

function EditorPanel({ openFile, onContentChange, onClose }) {
  if (!openFile) {
    return (
      <div className="editor-empty">
        <div className="editor-empty-icon">📄</div>
        <p className="editor-empty-title">No file open</p>
        <p className="editor-empty-hint">Click any file in the explorer to open it</p>
      </div>
    );
  }

  return (
    <div className="editor-panel">
      {/* Tab bar */}
      <div className="editor-tabbar">
        <div className="editor-tab active">
          <span className="editor-tab-icon">📄</span>
          <span className="editor-tab-name">{openFile.name}</span>
          <button
            className="editor-tab-close"
            onClick={onClose}
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="editor-breadcrumb">
        <span>{openFile.path || openFile.name}</span>
      </div>

      {/* Text area */}
      <textarea
        className="editor-textarea"
        value={openFile.content || ''}
        onChange={(e) => onContentChange(openFile.id, e.target.value)}
        placeholder={`// ${openFile.name}\n// Start typing...`}
        spellCheck="false"
      />
    </div>
  );
}

export default EditorPanel;
