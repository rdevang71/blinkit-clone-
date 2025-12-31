# Quick Start Guide

## Option 1: Local Development (Recommended)

### Prerequisites
- Node.js 16+
- MongoDB (running locally or in Docker)

### Steps

1. **Start MongoDB** (if not running):
```bash
# Using Docker
docker run -d -p 27017:27017 --name blinkit_mongo mongo
```

2. **Start Backend**:
```bash
cd backend
npm install
npm run seed        # Optional: populate sample products
npm run dev
```
Server runs on http://localhost:5000

3. **Start Frontend** (new terminal):
```bash
cd frontend
npm install
npm run dev
```
App runs on http://localhost:5173

---

## Option 2: Using Docker Compose

### Prerequisites
- Docker & Docker Compose installed

### Command
```bash
docker-compose up --build
```

Services will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: localhost:27017

---

## API Testing

Use **Postman** or **curl**:

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

---

## Troubleshooting

**MongoDB Connection Error**:
- Ensure MongoDB is running
- Check `MONGO_URI` in `backend/.env`

**Port Already in Use**:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Use `npm run dev -- --port 3000`

**API Not Responding**:
- Check `VITE_API_URL` in `frontend/.env`
- Backend logs should show connection status

---

For full project info, see [README.md](./README.md)
