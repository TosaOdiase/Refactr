# 🔄 File Transformer

**Convert files locally in your browser** — fast, private, and beautiful. Built with **Next.js, React, and Tailwind CSS**, this app allows users to transform images, audio, video, and documents into other formats without uploading anything to a server.

---

## ✨ Features

- 💾 **Local File Processing** – Privacy first. Files never leave your browser.
- 🎯 **Multi-Format Support** – Convert images, video, audio, PDFs, and more.
- ⚡ **Fast & Responsive UI** – Built with React + Tailwind + component architecture.
- 🔄 **Carousel Navigation** – View and configure multiple files before converting.
- 📎 **Drag & Drop Upload** – Smooth and intuitive user experience.
- 🎨 **Modern, Clean Design** – Minimalist aesthetic inspired by macOS/iOS style.

---

## 🧠 Tech Stack

| Tool           | Usage                          |
|----------------|---------------------------------|
| **Next.js**    | App framework (App Router)      |
| **React**      | UI components and hooks         |
| **Tailwind CSS** | Styling with utility classes  |
| **TypeScript** | Type-safe code and components   |
| **Custom Hooks** | Drag/drop, conversion logic   |
| **ESLint/Prettier** | Linting + formatting        |

---

## 📁 Project Structure

```
src/
├── app/                   # Next.js app router
│   └── page.tsx           # Main page entry
├── components/            # UI components
│   ├── layout/            # Navbar, layout shell
│   ├── file/              # File cards, formats, carousel
│   ├── preview/           # Result preview components
│   ├── actions/           # Buttons like Convert, Add
│   └── ui/                # Small reusable UI parts
├── hooks/                 # Custom logic (file uploads, API)
├── utils/                 # File helpers, preview URL
├── types/                 # TypeScript interfaces
├── styles/                # Global CSS / Tailwind
```

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/file-transformer.git
cd file-transformer
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Scripts

| Command           | Description                |
|------------------|----------------------------|
| `npm run dev`     | Start dev server           |
| `npm run build`   | Create production build    |
| `npm run lint`    | Run ESLint                 |
| `npm run format`  | Format with Prettier       |

---

## 🧪 Future Features

- 🔁 Batch Conversion
- 🗜️ Compression options
- 🌐 PWA support (offline-ready)
- 📤 Export/Download UI
- 🌙 Dark Mode

---

## 🙌 Acknowledgements

Inspired by clean tools like [Squoosh](https://squoosh.app) and macOS-style UI.

---

## 📘 License

MIT License. Feel free to fork and customize!
