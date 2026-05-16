# 📁 File Explorer

A VS Code-style File Explorer built with React + Vite as a take-home assignment.

## Features

- 📂 Display a nested file/folder tree
- ➕ Create files and folders (at root or inside any folder)
- ✎ Rename any file or folder
- ✕ Delete any file or folder (with confirmation for folders)
- 🔽 Expand / collapse folders by clicking them
- Dark VS Code-inspired UI

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI components |
| Vite 4 | Dev server & bundler |
| Plain CSS | Styling |
| JavaScript (ES6+) | Logic |

No TypeScript, no Redux, no Tailwind, no drag-and-drop or tree libraries.

---

## Getting Started

### 1. Clone / download the project

```bash
git clone <your-repo-url>
cd file-explorer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
file-explorer/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── chat-history.md
└── src/
    ├── main.jsx              ← React entry point
    ├── App.jsx               ← Root component
    ├── App.css               ← Global dark theme styles
    ├── components/
    │   ├── FileExplorer.jsx  ← State + toolbar + layout
    │   ├── FileTree.jsx      ← Renders root-level nodes
    │   └── FileTreeNode.jsx  ← Single recursive node
    └── utils/
        └── treeHelpers.js    ← Pure tree manipulation functions
```

---

## How Recursive Rendering Works

The key insight is that a file tree is a **recursive data structure** — folders contain children that can themselves be folders.

`FileTreeNode` renders one node. If that node is an open folder, it maps over `node.children` and renders another `FileTreeNode` for each child — passing `depth + 1` to increase indentation:

```jsx
{isFolder && node.isOpen && node.children.map((child) => (
  <FileTreeNode
    key={child.id}
    node={child}
    depth={depth + 1}   // ← indent one more level
    ...
  />
))}
```

This means React automatically handles any depth of nesting with the same component.

---

## Tree Data Shape

Each node is a plain JavaScript object:

```js
// File
{ id: "3", name: "App.jsx", type: "file" }

// Folder
{
  id: "1",
  name: "src",
  type: "folder",
  isOpen: true,
  children: [ /* more nodes */ ]
}
```

All mutations (`addNode`, `renameNode`, `deleteNode`, `toggleFolder`) live in `utils/treeHelpers.js` and are **pure functions** — they return a new tree without mutating the original. This makes them easy to test and reason about.

---

## Deployment to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option B — Vercel Dashboard

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import your GitHub repo.
4. Framework preset: **Vite** (auto-detected).
5. Click **Deploy**.

Your app will be live at `https://<project-name>.vercel.app`.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
