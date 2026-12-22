# Nyaya Setu
Societal Project (1BSOP308) – a digital bridge between citizens and verified lawyers.

## Features
- Client / Lawyer login and registration (SQLite backend, hashed passwords)
- AI helper: describe a problem (typed or spoken) or upload a photo/text of a legal paper; it is read in the browser (OCR) and categorized (Criminal, Family, Property, Civil, Cyber, Consumer, Labour, Corporate)
- Matching lawyers are listed automatically; book a consultation
- Chat between client and lawyer, plus **Nyaya Mitra** (🤖) that explains the case type and next steps
- Languages: English, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు

## Run locally
```
npm install
npm start      # http://localhost:3000
```
Delete any old `database.sqlite` once (passwords are now hashed).

## Deploy (free)
GitHub Pages cannot run Node. Deploy this repo on Render (Web Service, build `npm install`, start `npm start`) and everyone can use the same link. Opened from GitHub Pages without the backend, the site runs in demo mode (data stays in the browser).

*General legal information only, not legal advice.*
