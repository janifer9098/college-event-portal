# CampusVibe — Responsive College Event Portal

A responsive college-festival portal built with HTML5, CSS3, and vanilla JavaScript.

## Features
- Responsive landing page and mobile navigation
- Event cards with category filters (Cultural, Technical, Sports, Creative)
- Registration form with browser-side validation and confirmation message
- Three-day event schedule
- Festival gallery section
- Contact details and email/phone links
- Accessible labels, status messages, and reduced-motion support

## Run locally
1. Extract the project folder.
2. Open `index.html` in a modern browser.
3. For a local development server, open the folder in VS Code and use the Live Server extension, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Customise before submission
- Replace the sample festival dates, event names, venues, email, and phone number in `index.html`.
- Replace the sample college name/contact details with the actual institution's details.
- Add real festival photographs to the gallery if available.

## Important implementation note
The registration form is a front-end demonstration only. It validates the entered details and shows a confirmation in the browser; it does **not** save registrations to a database or email organisers. A backend/API and database are required for live registration storage.

## Suggested hosting
Deploy this static site using GitHub Pages, Netlify, or Vercel. Upload the project files (or connect the Git repository) and use the project root as the publish directory.

## Project structure
```
college-event-portal/
├── index.html
├── style.css
├── script.js
└── README.md
```
