# EyeROV Equipment Tracker

A full-stack web application for managing equipment. It allows users to add, view, edit, and delete equipment records. Changes are shared live across multiple browser tabs using WebSockets.

## Features

- User login with JWT authentication.
- Add new equipment.
- View all equipment.
- Edit equipment details.
- Delete equipment.
- Track equipment status:
  - Available
  - In Use
  - Maintenance
- Real-time updates across multiple browser tabs using WebSockets.
- Protected API endpoints.
- Responsive user interface.

## Technology Stack

**Frontend**
- React
- Vite
- Axios
- CSS

**Backend**
- Python
- Django
- Django REST Framework
- Django Channels
- Daphne
- Simple JWT

**Database**
- SQLite

**Real-time communication**
- WebSockets

## Project Structure

```text
EyeROV_Equipment_Tracker/
│
├── backend/
│   ├── accounts/
│   ├── config/
│   ├── equipment/
│   ├── venv/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.14 or compatible version
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Renusree-sri/EyeROV-Equipment-Tracker.git
cd EyeROV-Equipment-Tracker
```

### 2. Backend Setup

Open a terminal in the project folder.

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the backend server:

```bash
daphne -p 8000 config.asgi:application
```

Backend runs at:

http://127.0.0.1:8000/

### 3. Frontend Setup

Open another terminal in the project folder.

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173/

## Login

Use the Django administrator username and password created with the `createsuperuser` command to log in.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/token/` | Obtain JWT tokens |
| POST | `/api/token/refresh/` | Refresh access token |
| GET | `/api/equipment/` | List equipment |
| POST | `/api/equipment/` | Add equipment |
| GET | `/api/equipment/{id}/` | Retrieve equipment |
| PUT | `/api/equipment/{id}/` | Update equipment |
| PATCH | `/api/equipment/{id}/` | Partially update equipment |
| DELETE | `/api/equipment/{id}/` | Delete equipment |

Equipment API endpoints require JWT authentication.

## WebSocket

WebSocket endpoint:

```text
ws://127.0.0.1:8000/ws/equipment/
```

The application uses Django Channels to broadcast equipment changes. When equipment is added, updated, or deleted, connected browser tabs receive the update automatically without refreshing the page.

## How to Test Real-Time Updates

1. Start the backend and frontend servers.
2. Open the application in two browser tabs.
3. Log in using the same administrator account.
4. Add or update equipment in the first tab.
5. Check the second tab.
6. The equipment list should update automatically.

## Future Improvements

- Docker deployment.
- Improved user roles and permissions.
- Token refresh handling.
- Production database configuration.

## GitHub Repository

https://github.com/Renusree-sri/EyeROV-Equipment-Tracker