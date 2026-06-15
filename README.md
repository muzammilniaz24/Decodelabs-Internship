# Safar-e-Pakistan — Pakistan Tourism Website

Safar-e-Pakistan is a premium, fully responsive static frontend website designed to showcase the natural beauty, rich culture, and historical landmarks of Pakistan. Built from scratch with clean, human-written code, it strictly adheres to modern styling guidelines, semantic HTML5, and fluid responsiveness without external CSS or JS frameworks.

---

## 🎨 Design Philosophy & Vibe

The website uses a **Warm & Grounded** aesthetic that avoids sterile, robotic tech designs. 

### 1. Specific Color Tokens
- **Mocha Mousse (`#A5856F`)**: Grounding headings, borders, and primary CTA buttons.
- **Ethereal Blue (`#A0D4E0`)**: Dynamic highlights, tags, and interactive indicators.
- **Moonlit Grey (`#F2F0EA`)**: The base background, providing a soft, natural, and premium reading canvas.
- **Dark Espresso (`#2C221E`)**: Primary body text and dark high-contrast headings.

### 2. Typography Rules (Max 2 Fonts, 3 Weights)
The design imports Google Fonts with strictly **three** weights across the entire layout:
- **Headings Font**: `Inter` (Geometric Sans-serif)
  - `700` (Bold): Main hero title and sections headers.
  - `500` (Medium): Action buttons, navigation links, and tab triggers.
- **Body Font**: `Open Sans` (Clean, highly readable Sans-serif)
  - `400` (Regular): Main article narratives and description boxes.

---

## 🚀 Key Features

- **Semantic HTML5 Landmarks**: Written with proper tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, and `<footer>`) to maximize search-engine indexing (SEO) and screen-reader accessibility.
- **Mobile-First Layout**: Default styles target mobile dimensions (single-column stack). Fluid `@media` queries dynamically scale the layout into a 2-column structure (Main Content `70%` / Sidebar `30%`) on tablet (`768px`) and desktop (`1024px`) screen sizes.
- **Grid & Flexbox Architecture**: Uses CSS Grid for macro-layouts (e.g. main page split, destination card matrix) and Flexbox for micro-alignments (e.g. navigation elements, card controls, tabs).
- **Fluid Typography**: Employs `clamp()` functions to scale headings and text sizes smoothly across varying browser resolutions without hard breakpoints.
- **Interactive JS Elements**:
  - **Hamburger Drawer**: A slide-in navigation drawer for mobile views.
  - **Tabbed Travel Guide**: Interactive tabs in the sidebar allowing users to switch info sections (Weather, Culture, Tips).
  - **Enquiry Submission Modal**: Form submits trigger a beautiful success overlay window (closeable via button, backdrop clicks, or the Escape key).
  - **Auto-active Links & Scroll-to-Top**: Active navigation markers highlight automatically as you scroll down, and a smooth back-to-top button appears once scrolled.

---

## 📁 File Structure

```text
Project 1/
├── images/                   # High-fidelity scenic images (generated)
│   ├── pakistan_hero.png     # Sunset Hunza Valley hero background
│   ├── hunza_valley.png      # Karakoram river valleys destination card
│   ├── fairy_meadows.png     # Alpine meadows & Nanga Parbat destination card
│   └── lahore_fort.png       # Historic Mughal archways destination card
├── index.html                # Semantic HTML markup
├── style.css                 # Custom CSS stylesheet
├── script.js                 # Vanilla JS interaction script
└── README.md                 # Project documentation
```

---

## 💻 How to Run the Project

### Method 1: Direct File Preview
You can preview the website instantly by double-clicking the **`index.html`** file in your local file explorer. This will load it in any web browser.

### Method 2: Running a Local Web Server (Recommended)
If you want to run the project in a professional web server environment (simulating production hosting):
1. Open your terminal/command line in the project folder.
2. Run the following command using Node.js/npm:
   ```bash
   npx serve .
   ```
3. Open your browser and navigate to the localhost URL shown in your terminal (usually **`http://localhost:3000`**).
