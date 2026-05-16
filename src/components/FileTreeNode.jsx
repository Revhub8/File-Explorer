import React, { useState } from 'react';

function FileTreeNode({
  node, depth,
  onToggle, onRename, onDelete, onAddFile, onAddFolder, onOpenFile,
  activeFileId,
}) {
  const [hovered, setHovered] = useState(false);
  const isFolder = node.type === 'folder';
  const isActive = !isFolder && node.id === activeFileId;
  const icon = isFolder ? (node.isOpen ? '📂' : '📁') : '📄';
  const paddingLeft = depth * 18 + 10;

  function handleRowClick() {
    if (isFolder) onToggle(node.id);
    else onOpenFile(node);
  }

  function stop(fn) {
    return (e) => { e.stopPropagation(); fn(); };
  }

  return (
    <div className="tree-node-wrapper">
      <div
        className={`tree-node-row${hovered ? ' hovered' : ''}${isActive ? ' active' : ''}`}
        style={{ paddingLeft }}
        onClick={handleRowClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {isFolder && (
          <span className="node-chevron">{node.isOpen ? '▾' : '▸'}</span>
        )}
        {!isFolder && <span className="node-chevron" />}
        <span className="node-icon">{icon}</span>
        <span className="node-name">{node.name}</span>

        <span className="node-actions">
          {isFolder && (
            <>
              <button className="action-btn" title="New File inside" onClick={stop(() => onAddFile(node.id))}>+f</button>
              <button className="action-btn" title="New Folder inside" onClick={stop(() => onAddFolder(node.id))}>+d</button>
            </>
          )}
          <button className="action-btn" title="Rename" onClick={stop(() => onRename(node.id, node.name))}>✎</button>
          <button className="action-btn action-btn--delete" title="Delete" onClick={stop(() => onDelete(node.id, node.type, node.name))}>✕</button>
        </span>
      </div>

      {isFolder && node.isOpen && node.children && (
        <div className="tree-children">
          {node.children.map((child) => (
            <FileTreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              onToggle={onToggle}
              onRename={onRename}
              onDelete={onDelete}
              onAddFile={onAddFile}
              onAddFolder={onAddFolder}
              onOpenFile={onOpenFile}
              activeFileId={activeFileId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FileTreeNode;
