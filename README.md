# TellTown — Neighborhood Civic Issue & Hazard Tracker

**TellTown** is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application designed to help local residents report, prioritize, and track neighborhood infrastructure issues—such as potholes, broken streetlights, water leaks, sanitation overflow, and traffic hazards—from initial report to resolution.

---

## Features and Functionality

* **Civic Hazard Reporting:** Residents can submit structured reports including an issue title, street/landmark location, category (`Pothole`, `Streetlight`, `Water Leak`, `Sanitation`, `Traffic Hazard`, `Other`), severity level (`Low`, `Medium`, `High`, `Critical`), detailed description, and optional reporter name.
* **Live Neighborhood Statistics:** Real-time summary cards displaying **Total Reports**, **Reported**, **In Progress**, and **Resolved** counts dynamically aggregated from MongoDB.
* **Multi-Criteria Search, Filtering & Sorting:** Instant keyword search across titles, locations, and descriptions combined with status, category, and severity filters, sort options (`Newest First`, `Oldest First`, `Most Upvoted`), active filter indicators, and a one-click reset.
* **Community Upvoting & Lifecycle Management:** Citizens can upvote urgent hazards to raise visibility, edit issue details in place, advance resolution status (`Reported` → `In Progress` → `Resolved`), or delete duplicate/resolved entries.
* **Database Seeding & Input Validation:** Includes a standalone CLI seeding script (`server/seed.js`) to populate sample neighborhood data and strict `400`-level backend validation rejecting blank/whitespace strings and invalid enum values.

---

## Technologies Used

* **Frontend:** React 18, Vite, JavaScript (ES6+), CSS3 (`Inter` typography, responsive CSS Grid/Flexbox, custom inline SVG branding)
* **Backend:** Node.js, Express.js, Mongoose ODM, CORS, `dotenv`
* **Database:** MongoDB Atlas (Cloud NoSQL cluster)
* **Developer & AI Tooling:** Visual Studio Code, Git & GitHub, GitHub Copilot CLI, **Code0 (`frigga.code0`)** VS Code Extension

---

## Screenshots & Demonstration

### Dashboard & Live Statistics
![TellTown Dashboard](screenshot/dashboard.png)

### Issue Filing Form
![TellTown Issue Filing](screenshot/issue_filing.png)

### Issue Feed & Output
![TellTown Output](screenshot/output.png)

---

## Application Architecture

TellTown follows a clean **client–server architecture** with an **MVC (Model–View–Controller)** pattern on the backend:

```text
┌───────────────────────────┐        HTTP / JSON (REST API)        ┌──────────────────────────────┐
│   React + Vite Frontend   │ ◄──────────────────────────────────► │   Node.js + Express Server   │
│   (http://localhost:5173) │                                      │    (http://localhost:5000)   │
└───────────────────────────┘                                      └──────────────┬───────────────┘
                                                                                  │ Mongoose ODM
                                                                                  ▼
                                                                   ┌──────────────────────────────┐
                                                                   │     MongoDB Atlas Cluster    │
                                                                   │     (telltown / issues)      │
                                                                   └──────────────────────────────┘

Project Structure

Telltown/
├── client/                      # React + Vite frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── issuesApi.js     # Centralized Fetch API wrapper
│   │   ├── App.jsx              # Dashboard, report form, filters, edit UI, issue cards
│   │   ├── App.css              # Responsive layout, hero banner, badges, card styles
│   │   └── main.jsx             # React DOM root mount
│   ├── index.html               # App entry HTML & Google Fonts
│   ├── package.json
│   └── vite.config.js
├── server/                      # Node.js + Express MVC backend
│   ├── config/
│   │   └── db.js                # MongoDB Atlas connection handler
│   ├── controllers/
│   │   └── issueController.js   # CRUD, stats aggregation, upvote, and validation logic
│   ├── middleware/
│   │   └── errorHandler.js      # Centralized error-handling middleware
│   ├── models/
│   │   └── Issue.js             # Mongoose schema, defaults, and enums
│   ├── routes/
│   │   └── issueRoutes.js       # Express REST routes (/api/issues)
│   ├── seed.js                  # Database seeding script (6 sample civic reports)
│   ├── server.js                # Express app initialization & middleware
│   └── package.json
├── screenshots/                 # Application screenshots for documentation
├── .gitignore                   # Excludes node_modules and .env secrets
└── README.md
