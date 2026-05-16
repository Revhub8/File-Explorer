import React, { useState } from 'react';
import FileTree from './FileTree.jsx';
import Modal from './Modal.jsx';
import EditorPanel from './EditorPanel.jsx';
import {
  generateId, addNode, renameNode, deleteNode,
  toggleFolder, updateContent, findNode, openFolder, getPath,
} from '../utils/treeHelpers.js';

const initialData = [
  {
    id: '1', name: 'src', type: 'folder', isOpen: true,
    children: [
      {
        id: '2', name: 'components', type: 'folder', isOpen: true,
        children: [
          { id: '3', name: 'Button.tsx', type: 'file', content: '// Button component\nexport function Button({ children, onClick }) {\n  return <button onClick={onClick}>{children}</button>;\n}\n' },
          { id: '4', name: 'Tree.tsx', type: 'file', content: '// Tree component\n' },
          { id: '5', name: 'TreeNode.tsx', type: 'file', content: '// TreeNode component\n' },
        ],
      },
      { id: '6', name: 'App.tsx', type: 'file', content: '// App root\nimport React from "react";\n\nfunction App() {\n  return <div>Hello World</div>;\n}\n\nexport default App;\n' },
      { id: '7', name: 'main.tsx', type: 'file', content: '// Entry point\nimport React from "react";\nimport ReactDOM from "react-dom/client";\nimport App from "./App";\n\nReactDOM.createRoot(document.getElementById("root")).render(<App />);\n' },
      { id: '8', name: 'index.css', type: 'file', content: '/* Global styles */\n* { box-sizing: border-box; margin: 0; padding: 0; }\nbody { font-family: sans-serif; }\n' },
    ],
  },
  { id: '9', name: 'public', type: 'folder', isOpen: false, children: [] },
  { id: '10', name: 'package.json', type: 'file', content: '{\n  "name": "my-app",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  }\n}\n' },
  { id: '11', name: 'README.md', type: 'file', content: '# My Project\n\nA React + Vite application.\n\n## Setup\n\n```bash\nnpm install\nnpm run dev\n```\n' },
];

function FileExplorer() {
  const [tree, setTree] = useState(initialData);
  const [modal, setModal] = useState(null);      // current modal config
  const [activeFile, setActiveFile] = useState(null); // currently open file
  const [darkMode, setDarkMode] = useState(true);

  // ── Open file in editor ──────────────────────────────────────
  function handleOpenFile(node) {
    const path = getPath(tree, node.id);
    setActiveFile({ ...node, path });
  }

  // ── Update file content when typing ─────────────────────────
  function handleContentChange(id, content) {
    setTree((prev) => updateContent(prev, id, content));
    // Keep activeFile in sync
    setActiveFile((prev) => prev?.id === id ? { ...prev, content } : prev);
  }

  // ── Toggle folder ────────────────────────────────────────────
  function handleToggle(id) {
    setTree((prev) => toggleFolder(prev, id));
  }

  // ── Add file ─────────────────────────────────────────────────
  function handleAddFile(parentId = null) {
    setModal({
      mode: 'input',
      title: '📄 New File',
      placeholder: 'filename.js',
      confirmLabel: 'Create',
      onConfirm: (name) => {
        const newFile = { id: generateId(), name, type: 'file', content: '' };
        setTree((prev) => {
          let next = addNode(prev, parentId, newFile);
          if (parentId) next = openFolder(next, parentId);
          return next;
        });
        setModal(null);
      },
    });
  }

  // ── Add folder ───────────────────────────────────────────────
  function handleAddFolder(parentId = null) {
    setModal({
      mode: 'input',
      title: '📁 New Folder',
      placeholder: 'folder-name',
      confirmLabel: 'Create',
      onConfirm: (name) => {
        const newFolder = { id: generateId(), name, type: 'folder', isOpen: true, children: [] };
        setTree((prev) => {
          let next = addNode(prev, parentId, newFolder);
          if (parentId) next = openFolder(next, parentId);
          return next;
        });
        setModal(null);
      },
    });
  }

  // ── Rename ───────────────────────────────────────────────────
  function handleRename(id, currentName) {
    setModal({
      mode: 'input',
      title: '✎ Rename',
      placeholder: 'new name',
      initialValue: currentName,
      confirmLabel: 'Rename',
      onConfirm: (name) => {
        setTree((prev) => renameNode(prev, id, name));
        // Update active file name if it's the one being renamed
        if (activeFile?.id === id) {
          setActiveFile((prev) => ({ ...prev, name, path: prev.path?.replace(/[^/]+$/, name) }));
        }
        setModal(null);
      },
    });
  }

  // ── Delete ───────────────────────────────────────────────────
  function handleDelete(id, type, name) {
    setModal({
      mode: 'confirm',
      title: '🗑 Delete',
      message: type === 'folder'
        ? `Delete folder "${name}" and all its contents? This cannot be undone.`
        : `Delete "${name}"? This cannot be undone.`,
      confirmLabel: 'Delete',
      onConfirm: () => {
        setTree((prev) => deleteNode(prev, id));
        if (activeFile?.id === id) setActiveFile(null);
        setModal(null);
      },
    });
  }

  return (
    <div className={`app-root ${darkMode ? 'dark' : 'light'}`}>
      {/* ── Activity bar ── */}
      <div className="activity-bar">
        <span className="activity-icon active" title="Explorer">⬜</span>
        <div className="activity-spacer" />
        <button
          className="theme-toggle"
          onClick={() => setDarkMode((d) => !d)}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      {/* ── Sidebar ── */}
      <div className="sidebar">
        {/* Section header */}
        <div className="sidebar-header">
          <span className="sidebar-title">Explorer</span>
          <div className="sidebar-header-actions">
            <button className="icon-btn" title="New File" onClick={() => handleAddFile(null)}>📄+</button>
            <button className="icon-btn" title="New Folder" onClick={() => handleAddFolder(null)}>📁+</button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="explorer-toolbar">
          <button className="toolbar-btn toolbar-btn--primary" onClick={() => handleAddFile(null)}>
            + New File
          </button>
          <button className="toolbar-btn toolbar-btn--outline" onClick={() => handleAddFolder(null)}>
            + New Folder
          </button>
        </div>

        <div className="sidebar-divider" />

        {/* Tree */}
        <div className="sidebar-tree">
          <FileTree
            tree={tree}
            onToggle={handleToggle}
            onRename={handleRename}
            onDelete={handleDelete}
            onAddFile={handleAddFile}
            onAddFolder={handleAddFolder}
            onOpenFile={handleOpenFile}
            activeFileId={activeFile?.id}
          />
        </div>
      </div>

      {/* ── Editor ── */}
      <div className="editor-area">
        <EditorPanel openFile={activeFile} onContentChange={handleContentChange} onClose={() => setActiveFile(null)} />
      </div>

      {/* ── Modal ── */}
      {modal && (
        <Modal
          modal={modal}
          onConfirm={modal.onConfirm}
          onCancel={() => setModal(null)}
        />
      )}
    </div>
  );
}

export default FileExplorer;
