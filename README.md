# 🗺️ Public Assets Tracking System

A simple web-based system to register, locate, and manage public assets like street lights, benches, and poles — built as a minor college project.

---

## 📌 Features

- **Register Assets** — Add assets with name, type, location, and status
- **Map View** — See all assets plotted on an interactive map (Leaflet.js)
- **QR Code Generation** — Each asset gets a unique QR code for quick access
- **Status Updates** — Mark assets as Working / Damaged / Under Repair
- **Dashboard** — Quick overview of total, damaged, and recently updated assets

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React (Vite) + Tailwind CSS       |
| Backend    | Python (Flask)                    |
| Database   | SQLite                            |
| Map        | Leaflet.js                        |
| QR Codes   | `qrcode` (Python library)         |

---

## 📁 Project Structure

```
public-assets-tracker/
│
├── backend/
│   ├── app.py              # Flask app entry point
│   ├── models.py           # Database models
│   ├── routes.py           # API routes
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MapView.jsx
│   │   │   ├── AddAsset.jsx
│   │   │   └── AssetDetail.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Backend (Flask)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | `/assets`           | Get all assets           |
| POST   | `/assets`           | Add a new asset          |
| GET    | `/assets/:id`       | Get asset by ID          |
| PUT    | `/assets/:id`       | Update asset status      |
| GET    | `/assets/:id/qr`    | Get QR code for asset    |

---

## 📦 Python Dependencies

```
flask
flask-cors
flask-sqlalchemy
qrcode[pil]
```

---

## 🖼️ Pages Overview

- **Dashboard** — Stats cards + list of recent assets
- **Map View** — All assets as markers on a Leaflet map
- **Add Asset** — Form to register a new asset with location picker
- **Asset Detail** — View full info + QR code + update status

---

## 🎓 Project Info

> Minor Project | B.Tech | [Your College Name]  
> Student: [Your Name] | Roll No: [XXXX]  
> Guide: [Guide Name]

---

## 🔮 Future Scope

- Mobile app for field workers
- Image upload per asset
- Export reports as PDF
- Role-based login (admin / viewer)