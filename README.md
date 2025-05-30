<!--
README.md for Refactr: Main project overview, features, tech stack, and setup instructions. Update as the project evolves.
-->
# Refactr

A modular, responsive web app for file conversion and media editing.

## Features
- Multi-image and document conversion (PNG, JPG, WebP, DOCX, PDF)
- Batch download (ZIP)
- Document preview
- Image cropping (freeform and presets)
- Video editing: trim, speed, crop
- Responsive design
- Modular, extendable codebase

## Tech Stack
- Next.js (App Router), TypeScript, Tailwind CSS
- React Dropzone, React Hook Form, Zod
- PDF.js, mammoth-browser, Cropper.js/React Easy Crop
- Backend: sharp, fluent-ffmpeg, mammoth, pdf-lib, multer, archiver

## Getting Started
1. `npm install`
2. `npm run dev`

## Folder Structure
- `/app` – Pages and API routes
- `/components/shared` – Reusable UI components
- `/lib` – Backend utilities
- `/types` – Shared types

## Contributing
PRs welcome! See the PRD for roadmap and requirements.