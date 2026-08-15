# Professional Portfolio SaaS - Web Application

A polished, fully responsive, client-side SaaS portfolio builder that enables developers to customize, preview, and persist their professional profile data using LocalStorage. Created as part of the CODTECH IT Solutions Full Stack Web Development Internship.

---

## Internship Project Information
- **Intern ID**:CT-5694
- **Full Name**: Dasari Sandhya
- **No. of Weeks**:4 Weeks
- **Project Name**: Professional Portfolio SaaS
- **Submission Date**: August 2026

---

## Project Overview
This application is designed as a lightweight, reliable, offline-first Software-as-a-Service (SaaS) utility. It allows developers to construct, manage, and instantly preview a customized, professional portfolio website without requiring manual coding or database setup. The data is saved directly on the client's browser, ensuring privacy, reliability, and fast response times.

---

## Project Scope
The goal of this application is to solve the friction of building a personal developer portfolio. By providing a form-driven interface and real-time layout compilation, users can configure:
1. Contact details and social integrations.
2. Custom categorization of technical and professional skills.
3. Chronological timeline for academic and professional education.
4. Project lists featuring live demo and code repository connections.
5. Verifiable course certificates.

---

## Key Features

1. **Stunning Dashboard (Portfolio Builder)**:
   - Dynamic tabbed sections to manage personal metadata, skill tags, education timelines, certificate arrays, and project cards.
   - Comprehensive form-level validations with error messaging (e.g. required field indicators and format checkers).
   - Dynamic CRUD support—add, update, and delete items with instant live synchronization.

2. **Interactive Live Preview**:
   - An optimized landing page design tailored for developer portfolios.
   - Distinct sections: Hero banner, About overview, Skill badge grids, Education timelines, Project showcase, Licenses/Certifications, and a Contact form.
   - Working contact links (email, phone, map anchors) and social anchors.
   - Working mockup of a contact messaging form.

3. **Theme customizer**:
   - Light and Dark modes. Dark mode is enabled by default to fit standard developer design templates.

4. **Reliable Storage Persistence**:
   - Save, update, and load state operations are handled via the web browser's `localStorage` API. No external database or setup is required.
   - Initial loading prepopulates the workspace with high-quality placeholder profile information, preventing empty/broken templates at start.
   - Actionable triggers to "Reset to Sample Data" or "Clear All Data" to build from scratch.

5. **Responsive & Modern UI/UX**:
   - Designed using custom CSS layouts combined with Bootstrap styling.
   - Tested responsive structures across mobile phones, tablets, and desktop monitors.
   - Polished transitions, glassmorphism containers, and typography.

---

## Technologies Used
- **Frontend Core**: React.js (v18.3.1)
- **Scaffolding/Bundler**: Vite
- **Styling Framework**: Bootstrap (v5.3.3)
- **Icon Library**: Bootstrap Icons (v1.11.3)
- **Data Layer**: Web Storage API (localStorage)
- **Typography**: Google Fonts (Outfit & Inter)

---

## Project Structure
```text
CODTECH-Professional-Portfolio/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vite.config.js
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── LandingPage.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioBuilder.jsx
│   │   ├── PortfolioPreview.jsx
│   │   └── ThemeToggle.jsx
│   └── utils/
│       └── dummyData.js
```

---

## Installation Steps

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd CODTECH-Professional-Portfolio
   ```

2. **Install Dependencies**:
   Ensure you have Node.js (v16.0.0 or higher) installed. Then run:
   ```bash
   npm install
   ```

---

## How to Run

### Development Server
To launch the application locally in development mode:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Production Build
To create an optimized production build:
```bash
npm run build
```
The compiled, production-ready static assets will be output in the `dist/` directory.

---

## Screenshots Section
*(Placeholders below)*

### Landing/Home Page
![Landing Page Screenshot Placeholder](https://via.placeholder.com/800x450?text=Landing+Page+Screenshot)

### Portfolio Dashboard / Builder
![Dashboard Screenshot Placeholder](https://via.placeholder.com/800x450?text=Dashboard+Builder+Screenshot)

### Live Portfolio Preview (Dark Mode)
![Preview Dark Mode Screenshot Placeholder](https://via.placeholder.com/800x450?text=Portfolio+Preview+Dark+Mode)

---

## Future Enhancements
- **Multi-template Selection**: Choose between multiple designer layout skins for the portfolio view.
- **Export/Import Portfolio**: Save the portfolio data as a JSON file and load it back on any browser.
- **PDF Export**: Generate a print-friendly curriculum vitae (Resume) from the input profile data.
- **Backend Deployment**: Optional integration with Firebase or Supabase for multi-device login.

---

## Author
- **Full Name**: Dasari Sandhya
- **Intern Role**: Full Stack Web Development Intern
- **Company**: CODTECH IT Solutions
