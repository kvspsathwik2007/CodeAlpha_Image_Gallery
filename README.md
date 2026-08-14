CodeAlpha Task 1 – Image Gallery
PixelVault Banner

PixelVault — A modern, responsive image gallery built with pure HTML, CSS & JavaScript.

HTML5CSS3JavaScript

📌 Project Overview
PixelVault is a fully responsive, production-quality image gallery web application developed as part of the CodeAlpha Frontend Development Internship — Task 1.

The gallery features a clean, premium dark theme with glassmorphism-inspired cards, a full-screen interactive lightbox, smooth category filtering, and polished micro-animations — all built with zero frameworks or external dependencies.

✨ Features
Feature Description
Responsive Gallery Fluid CSS Grid layout adapts from 1 to 4 columns across all screen sizes
Category Filtering Filter images by All, Nature, Travel, Animals, or Architecture — animated transitions
Interactive Lightbox Full-screen modal with dark backdrop, image counter, and smooth transitions
Previous / Next Navigation Cycle through images with loops (last ↔ first) via on-screen buttons
Keyboard Navigation ← Previous · → Next · Esc Close — fully keyboard accessible
Thumbnail Strip Scrollable thumbnail row inside lightbox for quick jumping
Hover Effects Zoom, overlay, and view icon revealed on card hover
Scroll Reveal Gallery cards animate in as they enter the viewport
Sticky Navbar Fixed navigation bar with glassmorphism background
Mobile Menu Animated hamburger menu for tablet and mobile viewports
Dynamic Year Footer year auto-generated via JavaScript
Lazy Loading Images use loading="lazy" for improved page load performance
Accessibility Semantic HTML, ARIA roles, focus states, keyboard support, alt text
Reduced Motion Respects prefers-reduced-motion for users who prefer less animation
Error Fallback Broken images display a styled placeholder automatically
🛠 Technologies
HTML5 — Semantic markup, ARIA roles, accessible forms
CSS3 — Custom properties, Grid, Flexbox, keyframe animations, transitions
Vanilla JavaScript — DOM manipulation, event listeners, IntersectionObserver, ES6+
No React. No Bootstrap. No Tailwind. No external JavaScript libraries. No backend.

📁 Folder Structure

Task-1-Image-Gallery/
│
├── index.html # Main HTML structure
├── style.css # All styling (variables, layout, components, animations)
├── script.js # All JavaScript (gallery, lightbox, filters, nav)
├── README.md # This file
│
└── assets/
└── images/ # Place local images here (optional)
🚀 How to Run
Option 1 — Open directly in browser (easiest)
Download or clone the project folder.
Open index.html in any modern browser:
Windows: Double-click index.html — or right-click → Open with → Chrome / Edge / Firefox
Mac: Double-click or open index.html in terminal
The gallery uses remote Unsplash image URLs, so an internet connection is required for images to display.

Option 2 — Local development server (recommended)
If you have Node.js installed:

bash

# Using npx serve (no install needed)

npx serve .

# Or using Python (if installed)

python -m http.server 8080
Then open http://localhost:8080 (or the port shown) in your browser.

Option 3 — VS Code Live Server
Install the Live Server extension in VS Code.
Right-click index.html → Open with Live Server.
The page opens automatically at http://127.0.0.1:5500.
Using Local Images (Offline mode)
To use local images instead of Unsplash URLs:

Place your images in assets/images/ (e.g., 01.jpg, 02.jpg, …).
Open script.js and replace each src: value with a relative path:
js

// Before
src: 'https://images.unsplash.com/photo-xxx?w=800&q=80',
// After
src: 'assets/images/forest-trail.jpg',
🎨 Design Highlights
Dark modern theme with a near-black #0a0a0f base
Glassmorphism navbar with backdrop blur
Gradient accent palette — purple #7c6ee6 · rose #e66eae · sky #6eb4e6
Playfair Display display font + Inter body font (Google Fonts)
CSS custom properties (design tokens) for a consistent design system
Scroll reveal animations using IntersectionObserver
Animated gradient orbs in the hero section
♿ Accessibility
All images include descriptive alt text
ARIA role, aria-label, aria-pressed, aria-modal, and aria-live attributes used throughout
Lightbox traps focus correctly and is keyboard navigable
Visible :focus-visible ring on all interactive elements
prefers-reduced-motion media query disables animations for users who prefer it
Color contrast ratios meet WCAG AA guidelines
📱 Responsive Breakpoints
Breakpoint Grid Columns Notes
< 320px 1 column Thumbnails hidden
320px – 424px 1 column Full-width cards
425px – 767px 2 columns Compact filter buttons
768px – 1023px 2–3 columns Hamburger menu active
1024px – 1199px 3 columns Standard layout
1200px+ 4 columns Full gallery grid
🔮 Future Improvements
Search — Free-text search across image titles and categories
Favourites — Heart / bookmark images, persist with localStorage
Download — One-click image download button in the lightbox
More Categories — Street Photography, Food, Abstract, Space
Drag Navigation — Swipe/drag gesture support for mobile lightbox
Dark/Light Mode Toggle — User-controlled theme switching
Masonry Layout — Pinterest-style variable-height grid option
Share — Native Web Share API integration
Infinite Scroll / Pagination — Load more images on demand
👨‍💻 CodeAlpha Internship
Developed as part of the CodeAlpha Frontend Development Internship.

Task 1 — Image Gallery Build a responsive, interactive image gallery using HTML, CSS, and JavaScript.

📄 License
This project is open for educational and portfolio purposes.
Images are sourced from Unsplash and subject to the Unsplash License.

Made with ❤️ · PixelVault · CodeAlpha Internship
