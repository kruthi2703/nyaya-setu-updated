# Nyaya Setu
A digital bridge between clients and lawyers. Societal Project (1BSOP308), BMSIT&M.

## Features
- Find lawyers by specialization, city, experience and fee; verified profiles
- Register / login as client or lawyer; book appointments with date and time slots
- Per-appointment messaging between client and lawyer; complaints; admin panel to verify lawyers
- **Nyaya Mitra (AI helper):** describe a problem by typing or voice, or attach a photo / text of a legal paper. It is read in the browser (OCR), categorized into one of 8 legal areas, and links to matching lawyers
- Languages: English, हिन्दी, ಕನ್ನಡ, தமிழ், తెలుగు

## Run locally
Backend (Python 3):
```
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python app.py              # http://127.0.0.1:5001
python create_admin.py     # optional: create an admin account
```
Frontend: open `frontend/index.html` through any static server, e.g.
```
cd frontend && python3 -m http.server 8080    # http://localhost:8080
```

## Deploy
Backend on Render (Web Service, root `backend`, `gunicorn app:app`, set `SECRET_KEY` and `DATABASE_URL`); frontend as a Render Static Site with publish directory `frontend`. Update the live URL in `frontend/js/config.js`.

*Nyaya Setu gives general legal information, not legal advice. Lawyer names in the demo data are sample entries.*
