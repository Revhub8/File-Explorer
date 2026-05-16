// Generate a simple unique ID
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function addNode(tree, parentId, newNode) {
  if (parentId === null) return [...tree, newNode];
  return tree.map((node) => {
    if (node.id === parentId && node.type === 'folder')
      return { ...node, children: [...(node.children || []), newNode] };
    if (node.children) return { ...node, children: addNode(node.children, parentId, newNode) };
    return node;
  });
}

export function renameNode(tree, id, newName) {
  return tree.map((node) => {
    if (node.id === id) return { ...node, name: newName };
    if (node.children) return { ...node, children: renameNode(node.children, id, newName) };
    return node;
  });
}

export function deleteNode(tree, id) {
  return tree
    .filter((node) => node.id !== id)
    .map((node) => {
      if (node.children) return { ...node, children: deleteNode(node.children, id) };
      return node;
    });
}

export function toggleFolder(tree, id) {
  return tree.map((node) => {
    if (node.id === id && node.type === 'folder') return { ...node, isOpen: !node.isOpen };
    if (node.children) return { ...node, children: toggleFolder(node.children, id) };
    return node;
  });
}

export function updateContent(tree, id, content) {
  return tree.map((node) => {
    if (node.id === id) return { ...node, content };
    if (node.children) return { ...node, children: updateContent(node.children, id, content) };
    return node;
  });
}

export function findNode(tree, id) {
  for (const node of tree) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function openFolder(tree, id) {
  return tree.map((node) => {
    if (node.id === id) return { ...node, isOpen: true };
    if (node.children) return { ...node, children: openFolder(node.children, id) };
    return node;
  });
}

export function getPath(tree, targetId, prefix = '') {
  for (const node of tree) {
    const current = prefix ? `${prefix}/${node.name}` : node.name;
    if (node.id === targetId) return current;
    if (node.children) {
      const found = getPath(node.children, targetId, current);
      if (found) return found;
    }
  }
  return null;
}
