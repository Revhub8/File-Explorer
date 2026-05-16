import React from 'react';
import FileTreeNode from './FileTreeNode.jsx';

function FileTree({ tree, onToggle, onRename, onDelete, onAddFile, onAddFolder, onOpenFile, activeFileId }) {
  if (tree.length === 0) {
    return <p className="empty-msg">No files yet. Use the buttons above to create one!</p>;
  }
  return (
    <div className="file-tree">
      {tree.map((node) => (
        <FileTreeNode
          key={node.id}
          node={node}
          depth={0}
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
  );
}

export default FileTree;
