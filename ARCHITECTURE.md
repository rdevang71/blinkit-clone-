# Blinkit Clone MERN - Architecture & Folder Structure

## 📦 Complete Project Layout

```
Blinkit Clone/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── models/
│   │   │   ├── User.js               # User schema
│   │   │   ├── Product.js            # Product schema
│   │   │   └── Order.js              # (future)
│   │   ├── controllers/
│   │   │   ├── authController.js     # Auth logic
│   │   │   ├── productController.js  # Product logic
│   │   │   └── orderController.js    # (future)
│   │   ├── routes/
│   │   │   ├── auth.js               # Auth endpoints
│   │   │   ├── products.js           # Product endpoints
│   │   │   └── orders.js             # (future)
│   │   ├── middleware/               # (future)
│   │   │   └── authMiddleware.js
│   │   └── index.js                  # Server entry point
│   ├── seed.js                       # Database seed
│   ├── Dockerfile                    # Docker config
│   ├── package.json
│   ├── .env                          # Environment variables
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   ├── CSS/
│   │   │   ├── style.css
│   │   │   └── media.css
│   │   ├── Images/                   # Product images
│   │   └── scripts/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx              # Product listing
│   │   │   ├── ProductPage.tsx       # Product detail
│   │   │   ├── Cart.tsx              # Shopping cart
│   │   │   ├── Auth.tsx              # Login/Register
│   │   │   └── Admin.tsx             # (future)
│   │   ├── components/               # (future)
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── services/
│   │   │   └── api.ts                # Axios instance
│   │   ├── App.tsx                   # Router setup
│   │   ├── main.tsx                  # React entry
│   │   └── App.css
│   ├── Dockerfile
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── docker-compose.yml               # Multi-container setup
├── QUICKSTART.md                    # Quick setup guide
├── README.md                        # Full documentation
└── Blinkit_API.postman_collection.json  # API testing
```

---

## 🗂️ File Descriptions

### Backend Core

| File | Purpose |
|------|---------|
| `src/config/db.js` | Mongoose connection setup |
| `src/models/*.js` | MongoDB schema definitions |
| `src/controllers/*.js` | Business logic & DB operations |
| `src/routes/*.js` | Express route handlers |
| `src/index.js` | Server initialization |
| `seed.js` | Populate initial data |

### Frontend Core

| File | Purpose |
|------|---------|
| `src/pages/*.tsx` | Page components with routing |
| `src/services/api.ts` | Axios HTTP client config |
| `src/App.tsx` | React Router setup |
| `public/` | Static assets & images |
| `vite.config.ts` | Build tool configuration |

---

## 🔄 Data Flow

```
User → Frontend (React)
   ↓
React Router → Pages (Home/Product/Cart/Auth)
   ↓
API Service (Axios) → Backend Routes
   ↓
Express Handlers → Controllers
   ↓
Database (MongoDB) → Mongoose Models
   ↓
Response → Frontend → UI Update
```

---

## 📋 API Endpoints

### Authentication
```
POST   /api/auth/register    Register new user
POST   /api/auth/login       User login
```

### Products
```
GET    /api/products         List all products
GET    /api/products/:id     Get product by ID
POST   /api/products         Create product (admin)
PUT    /api/products/:id     Update product (future)
DELETE /api/products/:id     Delete product (future)
```

### Orders (Future)
```
POST   /api/orders           Create order
GET    /api/orders/:id       Get order details
GET    /api/orders           User's orders
```

---

## 🚀 Development Workflow

1. **Local Dev**: Run `npm run dev` in both directories
2. **Testing**: Use Postman collection for API testing
3. **Seeding**: Run `npm run seed` to populate products
4. **Building**: Use `npm run build` for production
5. **Deployment**: Docker Compose or cloud platforms

---

## 🔧 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend UI** | React 19, TypeScript, Vite |
| **Frontend Routing** | React Router v7 |
| **Frontend HTTP** | Axios |
| **Backend Server** | Express.js |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JWT + bcryptjs |
| **Environment** | Node.js |
| **Containerization** | Docker + Docker Compose |

---

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/blinkit
JWT_SECRET=your_secret_key
PORT=5000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Next Enhancements

- [ ] Add Cart API endpoints
- [ ] Implement Order management
- [ ] User profile page
- [ ] Admin dashboard
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Reviews & ratings
- [ ] Search & filtering
- [ ] Email notifications
- [ ] CI/CD pipeline
- [ ] Cloud deployment (AWS/Azure/Vercel)

