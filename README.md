# NutriSport Backend API

A production-ready REST API for a **fitness supplement ecommerce mobile app** built with **Node.js, Express, and MongoDB**.

---

## 🚀 Tech Stack

| Tech | Purpose |
|---|---|
| Node.js + Express | Server & Routing |
| MongoDB + Mongoose | Database & ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| multer | Image upload |
| express-validator | Input validation |
| dotenv | Environment config |
| morgan | HTTP request logging |

---

## 📁 Folder Structure

```
src/
├── app.js                   # Express app setup
├── server.js                # Entry point
├── config/
│   └── index.js             # Environment config
├── database/
│   └── connection.js        # MongoDB connection
├── middleware/
│   ├── auth.middleware.js   # JWT protect + admin guard
│   ├── error.middleware.js  # Global error handler
│   └── upload.middleware.js # Multer image upload
├── modules/
│   ├── auth/
│   │   ├── auth.service.js
│   │   ├── auth.controller.js
│   │   └── auth.routes.js
│   ├── product/
│   │   ├── product.model.js
│   │   ├── product.service.js
│   │   ├── product.controller.js
│   │   └── product.routes.js
│   ├── cart/
│   │   ├── cart.service.js
│   │   ├── cart.controller.js
│   │   └── cart.routes.js
│   ├── order/
│   │   ├── order.model.js
│   │   ├── order.service.js
│   │   ├── order.controller.js
│   │   └── order.routes.js
│   └── user/
│       └── user.model.js
└── utils/
    ├── appError.js          # Custom error class
    └── catchAsync.js        # Async error wrapper
uploads/
└── products/                # Uploaded product thumbnails
```

---

## ⚙️ Setup & Running

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your values
```

**.env** variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutrisport
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=30d
```

### 3. Start MongoDB
Make sure MongoDB is running locally:
```bash
# macOS/Linux (via brew or service)
mongod --dbpath /data/db

# Or use MongoDB Atlas: replace MONGODB_URI in .env with your Atlas connection string
```

### 4. Run the server

| Command | Description |
|---|---|
| `npm run dev` | Development mode (nodemon + logging) |
| `npm start` | Production mode |

Server starts at `http://localhost:5000`

---

## 🔑 Authentication

All protected routes require a **Bearer token** in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

### Role-based Access
- **User** — can manage their own cart, orders, and profile
- **Admin** — can create, update, delete products (set `isAdmin: true` manually in DB for now)

---

## 📦 API Endpoints

### Auth
| Method | URL | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | ❌ | Register a new user |
| POST | `/api/auth/login` | ❌ | Login with email & password |
| GET | `/api/auth/profile` | ✅ User | Get own profile |
| PUT | `/api/auth/profile` | ✅ User | Update own profile |

### Products
| Method | URL | Auth | Description |
|---|---|---|---|
| GET | `/api/products` | ❌ | Get all products (paginated) |
| GET | `/api/products/category/:category` | ❌ | Filter by category |
| GET | `/api/products/popular` | ❌ | Popular products |
| GET | `/api/products/discounted` | ❌ | Discounted products |
| GET | `/api/products/new` | ❌ | New products |
| GET | `/api/products/:id` | ❌ | Single product |
| POST | `/api/products` | ✅ Admin | Create product (multipart/form-data) |
| PUT | `/api/products/:id` | ✅ Admin | Update product |
| DELETE | `/api/products/:id` | ✅ Admin | Delete product |

**Pagination**: add `?page=1&limit=10` to any list endpoint.

**Product Categories**: `Protein`, `Creatine`, `Pre-Workout`, `Gainers`, `Accessories`

### Cart
| Method | URL | Auth | Description |
|---|---|---|---|
| GET | `/api/cart` | ✅ User | View cart |
| POST | `/api/cart/add` | ✅ User | Add item to cart |
| PUT | `/api/cart/update` | ✅ User | Update item quantity |
| DELETE | `/api/cart/remove/:productId` | ✅ User | Remove item from cart |

### Orders
| Method | URL | Auth | Description |
|---|---|---|---|
| POST | `/api/orders/create` | ✅ User | Checkout (converts cart to order) |
| GET | `/api/orders/my` | ✅ User | Get my order history |

---

## 🧪 Testing with Postman

Import `NutriSport.postman_collection.json` into Postman.

**Quick workflow:**
1. **Signup** → copy the `token` from the response
2. Set `token` variable in the collection
3. Test **Get Profile**, **Add to cart**, etc.
4. For admin routes, set `admin_token` using a user with `isAdmin: true`

---

## 📤 Image Upload

Product thumbnails are uploaded via `multipart/form-data` with field name `thumbnail`.

Uploaded images are served at:
```
GET http://localhost:5000/uploads/products/<filename>
```

---

## ❌ Error Responses

All errors follow this consistent format:

```json
{
  "status": "fail",
  "message": "Incorrect email or password"
}
```

| Status Code | Meaning |
|---|---|
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (not admin) |
| 404 | Resource not found |
| 500 | Internal server error |
