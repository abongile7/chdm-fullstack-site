# Chris Hani District Municipality Full-Stack Site

Responsive Node/Express/EJS website for a modern CHDM presentation build.

## Features
- Public pages: home, leadership, wards, news, services, documents, tenders, jobs, contact
- Backend forms:
  - jobs application with file upload
  - service request / complaints
  - contact form
- Admin dashboard with CSV exports
- Mobile-friendly layout
- Ready for GitHub + Render deployment

## Local run
```bash
npm install
npm start
```

Open http://localhost:3000

## Demo admin login
Default values are controlled by environment variables.

- Username: `admin`
- Password: `ChangeMe2026!`

Change these before public sharing.

## Environment variables
Copy `.env.example` to `.env` if you want to customise:
- `PORT`
- `SESSION_SECRET`
- `ADMIN_USER`
- `ADMIN_PASSWORD`

## Render deploy
This repository includes a `render.yaml`, but you can also deploy manually as a Render Web Service:
- Build command: `npm install`
- Start command: `npm start`

## Data notes
Form submissions are stored in local JSON files inside `/storage`.
Uploads are stored in `/uploads`.

On free hosting, file storage is usually ephemeral. For a longer-lived deployment, add persistent storage or move submissions to a real database.


## Branding note

This package has been updated to reflect the latest official leadership and current-affairs items found on CHDM’s published pages and 2025 annual financial statements. Exact reuse of the municipality’s logo and original site photography should only be done with municipal approval or with official source files.
