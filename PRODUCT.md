You are a senior backend engineer. Generate a production-ready REST API backend using **Node.js, Express, and MongoDB (Mongoose)**.

The backend will power a **fitness supplement ecommerce mobile app**.

Use **clean architecture**, modular folder structure, JWT authentication, and proper validation.

Tech requirements:

* Node.js
* Express.js
* MongoDB with Mongoose
* JWT authentication
* bcrypt for password hashing
* multer for image upload
* dotenv
* express-validator
* MVC structure
* role-based access (Admin / User)

Folder structure example:

src
controllers
models
routes
middleware
services
utils
config
server.js

---

### USER MODEL

```
Customer {
  id: String
  firstName: String
  lastName: String
  email: String
  password: String (hashed)
  city: String?
  postalCode: Number?
  address: String?
  phoneNumber: {
      dialCode: Number
      number: String
  }
  cart: [CartItem]
  isAdmin: Boolean
}
```

### CART ITEM

```
CartItem {
  productId: ObjectId
  quantity: Number
}
```

---

### PRODUCT MODEL

```
Product {
  id: String
  createdAt: Number
  title: String
  description: String
  thumbnail: String
  category: String
  flavors: [String]
  weight: Number
  price: Number
  isPopular: Boolean
  isDiscounted: Boolean
  isNew: Boolean
}
```

### PRODUCT CATEGORIES

Protein
Creatine
Pre-Workout
Gainers
Accessories

---

# AUTH FEATURES

User can:

* Sign up with email and password
* Login with email and password
* View their profile
* Update their profile

Use **JWT authentication**.

Routes:

POST /api/auth/signup
POST /api/auth/login
GET /api/auth/profile

---

# PRODUCT FEATURES

Admin can:

* Create product
* Update product
* Delete product

Users can:

* Get all products
* Get products by category
* Get popular products
* Get discounted products
* Get new products
* Get single product

Routes:

POST /api/products (admin only)
PUT /api/products/:id (admin only)
DELETE /api/products/:id (admin only)

GET /api/products
GET /api/products/category/:category
GET /api/products/popular
GET /api/products/discounted
GET /api/products/new
GET /api/products/:id

---

# CART FEATURES

Users can:

* Add product to cart
* Remove product from cart
* Update quantity
* View cart

Routes:

POST /api/cart/add
PUT /api/cart/update
DELETE /api/cart/remove/:productId
GET /api/cart

---

# ORDER / PURCHASE

User can purchase cart items.

Routes:

POST /api/orders/create
GET /api/orders/my

Order Model:

```
Order {
 userId
 products: [
   {
     productId
     quantity
     price
   }
 ]
 totalPrice
 status
 createdAt
}
```

---

# ADDITIONAL REQUIREMENTS

* Proper error handling
* Middleware for JWT authentication
* Middleware for admin authorization
* Pagination for product listing
* Image upload for product thumbnail
* Environment variables for secrets
* Use async/await
* Clean reusable services

---

Generate the **complete backend including:**

* Mongoose schemas
* Controllers
* Routes
* Middleware
* Server setup
* Example .env file
* Sample API responses
* Postman collection example

Also include instructions for:

* running the server
* connecting MongoDB
* testing APIs



Node Backend (Base Structure)

src
 ├── modules
 │   ├── auth
 │   ├── product
 │   ├── cart
 │   ├── order
 │   └── user
 ├── middleware
 ├── config
 ├── database
 ├── utils
 └── server.js