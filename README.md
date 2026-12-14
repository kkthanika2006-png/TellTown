# TellTown — Neighborhood Civic Issue & Hazard Tracker

**TellTown** is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application that empowers residents to report, track, prioritize, and resolve local civic infrastructure issues—such as potholes, broken streetlights, water leaks, sanitation problems, and traffic hazards—in real time.

---

## Key Features

* **Real-Time Civic Reporting:** Submit issues with a title, street/landmark location, category, severity level (`Low`, `Medium`, `High`, `Critical`), detailed description, and optional reporter name.
* **Live Dashboard & Statistics:** Displays live aggregated counts for **Total Reports**, **Reported**, **In Progress**, and **Resolved** issues.
* **Multi-Criteria Search & Filtering:** Filter reports dynamically by status, category, and severity, search by keyword across title/location/description, and sort by newest, oldest, or most upvoted.
* **Community Upvoting & Status Lifecycle:** Residents can upvote urgent hazards to surface high-priority problems, edit issue details, advance status (`Reported` → `In Progress` → `Resolved`), or delete resolved/duplicate entries.
* **Database Seeding & Input Validation:** Includes a CLI seed script (`server/seed.js`) for sample neighborhood data and backend validation rejecting empty/whitespace inputs and invalid enum values.

---

## Tech Stack & Architecture

* **Frontend (`client/`):** React 18, Vite, modern responsive CSS (`Inter` typography, sticky report form, color-coded status/severity badges, custom TellTown SVG branding).
* **Backend (`server/`):** Node.js, Express.js (MVC pattern with separated routes, controllers, models, config, and error-handling middleware), Mongoose ODM.
* **Database:** MongoDB Atlas cloud cluster (`telltown` database).
* **AI-Assisted Workflow:** Integrated **Code0 (`frigga.code0`)** via GitHub Copilot CLI in VS Code for targeted feature extensions, validation hardening, and documentation.

### Project Structure

```text
Telltown/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── issuesApi.js # REST API client wrapper
│   │   ├── App.jsx          # Main dashboard, filters, modal/edit, issue cards
│   │   ├── App.css          # Responsive styling & badge system
│   │   └── main.jsx         # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                  # Node.js + Express MVC backend
│   ├── config/
│   │   └── db.js            # MongoDB Atlas connection logic
│   ├── controllers/
│   │   └── issueController.js # CRUD, stats, upvote, validation logic
│   ├── middleware/
│   │   └── errorHandler.js  # Centralized Express error handler
│   ├── models/
│   │   └── Issue.js         # Mongoose schema & enums
│   ├── routes/
│   │   └── issueRoutes.js   # REST API route definitions
│   ├── seed.js              # Sample civic data seeding script
│   ├── server.js            # Express app entry point
│   └── package.json
├── .gitignore               # Excludes .env and node_modules
└── README.md
