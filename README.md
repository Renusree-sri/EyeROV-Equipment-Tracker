
# EyeROV Equipment Tracker

A full-stack web application to manage and monitor equipment with real-time updates using WebSockets.

## Features

- Add new equipment.
- View all equipment.
- Edit equipment details.
- Delete equipment.
- Track equipment status:
  - Available
  - In Use
  - Maintenance
- JWT-based user authentication.
- Login and logout functionality.
- Protected REST API endpoints.
- Real-time updates across multiple browser tabs using WebSockets.
- Responsive React user interface.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Python
- Django
- Django REST Framework
- Django Channels
- Daphne
- Simple JWT

### Database
- SQLite

## Project Structure

```text
EyeROV_Equipment_Tracker/
│
├── backend/
│   ├── config/
│   ├── accounts/
│   ├── equipment/
│   ├── manage.py
│   └── db.sqlite3
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:

- Python 3.14 or compatible version
- Node.js and npm
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EyeROV_Equipment_Tracker
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install django djangorestframework channels daphne django-cors-headers djangorestframework-simplejwt
```

Run database migrations:

```bash
python manage.py migrate
```

Create a superuser:

```bash
python manage.py createsuperuser
```

Start the backend server:

```bash
daphne -p 8000 config.asgi:application
```

Backend URL:

http://127.0.0.1:8000/

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm install axios
npm run dev
```

Frontend URL:

http://localhost:5173/

Log in using the Django superuser credentials created during backend setup.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/token/ | User login |
| POST | /api/token/refresh/ | Refresh access token |
| GET | /api/equipment/ | List equipment |
| POST | /api/equipment/ | Add equipment |
| GET | /api/equipment/{id}/ | Retrieve equipment |
| PUT | /api/equipment/{id}/ | Update equipment |
| PATCH | /api/equipment/{id}/ | Partially update equipment |
| DELETE | /api/equipment/{id}/ | Delete equipment |

Equipment API endpoints require JWT authentication.

## WebSocket

WebSocket URL:

```text
ws://127.0.0.1:8000/ws/equipment/?token=ACCESS_TOKEN
```

When equipment is created, updated, or deleted, the backend broadcasts an event to connected users.

All authenticated frontend tabs automatically refresh their equipment lists when an update is received.

## Equipment Status Options

- Available
- In Use
- Maintenance

## Database

SQLite is used to store equipment information and user accounts.

## Future Improvements

- Docker and Docker Compose deployment.
- Improved user roles and permissions.
- Production deployment.
- Automated testing.

## Author

Developed as part of the EyeROV Full-Stack Equipment Tracker assignment.
