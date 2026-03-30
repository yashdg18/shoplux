# ◆ ShopLux — Full Stack E-Commerce (MERN Stack)

A premium e-commerce web application built with:
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (SPA)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT (JSON Web Tokens) + bcrypt
- **Payments**: Stripe
- **Images**: Cloudinary

---

## 📁 Project Structure

```
ShopLux/
├── index.html          ← Single Page App (all pages in one file)
├── style.css           ← All CSS (1800+ lines, luxury dark theme)
├── app.js              ← All JavaScript (routing, API, cart, auth)
└── server/
    ├── server.js           ← Express app entry point
    ├── .env.example        ← Environment variables template
    ├── package.json
    ├── config/
    │   └── db.js           ← MongoDB connection
    ├── models/
    │   ├── userModel.js    ← User schema (bcrypt + JWT)
    │   ├── productModel.js ← Product + Reviews schema
    │   ├── categoryModel.js
    │   └── orderModel.js   ← Order schema (fixed)
    ├── controllers/
    │   ├── userController.js
    │   ├── productController.js
    │   ├── categoryController.js
    │   └── orderController.js  ← (fixed: qty bug, required fields)
    ├── middlewares/
    │   ├── authMiddleware.js   ← (fixed: Bearer + Cookie support)
    │   └── multer.js
    ├── routes/
    │   ├── userRoutes.js
    │   ├── productRoutes.js
    │   ├── categoryRoutes.js
    │   └── orderRoutes.js
    └── utils/
        └── features.js
```

---

## 🚀 How to Run

### Step 1 — Backend Setup
```bash
cd server
npm install

# Create environment file
cp .env.example .env
# → Open .env and fill in MONGO_URL and JWT_SECRET (minimum)

npm run dev
# Server starts at http://localhost:8080
```

### Step 2 — Frontend
```bash
# Option A: VS Code Live Server (recommended)
# Right-click index.html → "Open with Live Server"
# Opens at http://localhost:5500

# Option B: npx serve
npx serve .
```

### 💡 Demo Mode (No Backend Needed)
Open `index.html` directly in browser. The app works offline with:
- Demo products (from picsum.photos)
- Cart stored in localStorage
- Login works with any email/password (skips API check)

---

## 🔑 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/v1/user/register` | No | Register user |
| POST | `/api/v1/user/login` | No | Login, returns JWT |
| GET | `/api/v1/user/profile` | ✓ | Get user profile |
| GET | `/api/v1/user/logout` | ✓ | Logout |
| PUT | `/api/v1/user/profile-update` | ✓ | Update profile |
| GET | `/api/v1/product/get-all` | No | All products |
| GET | `/api/v1/product/top` | No | Top 3 products |
| GET | `/api/v1/product/:id` | No | Single product |
| POST | `/api/v1/product/create` | Admin | Create product |
| GET | `/api/v1/cat/get-all` | No | All categories |
| POST | `/api/v1/cat/create` | Admin | Create category |
| POST | `/api/v1/order/create` | ✓ | Place order |
| GET | `/api/v1/order/my-orders` | ✓ | My orders |
| POST | `/api/v1/order/payments` | ✓ | Stripe payment |
| GET | `/api/v1/order/admin/get-all-orders` | Admin | All orders |

---

## 🎤 Interview — How to Explain This Project

### One-liner:
> "I built a full-stack e-commerce web app using the MERN stack — MongoDB for the database, Express and Node.js for the REST API backend, and vanilla HTML/CSS/JavaScript for the frontend as a Single Page Application."

### Frontend Explanation:
- All pages (Login, Home, Products, Cart, Checkout, Account) live in one `index.html`
- Navigation works by showing/hiding `<div>` sections with JavaScript (no page reload)
- Cart is stored in `localStorage` — persists across sessions
- State is managed in a global `state` object (similar to Redux concept)
- CSS uses custom properties (variables) for consistent theming

### Backend Explanation:
- Express.js REST API with 5 route modules: user, product, category, order, test
- MongoDB with Mongoose ODMs for User, Product, Category, Order
- JWT authentication — token stored in localStorage, sent in Authorization header
- bcrypt hashes passwords before saving (one-way encryption)
- Cloudinary stores product images, returns URL saved in MongoDB
- Stripe handles payment intents for card payments

### Authentication Flow:
1. User logs in → POST /api/v1/user/login with email + password
2. Server: finds user → bcrypt.compare(password, hash) → generates JWT
3. Token returned to frontend → stored in localStorage
4. Every protected request: sends `Authorization: Bearer <token>` header
5. isAuth middleware: extracts token → JWT.verify() → attaches user to req
6. Controller uses req.user._id to fetch user-specific data

---

## 🐛 Bugs Fixed (from original)

| Bug | Fix |
|-----|-----|
| `authMiddleware` only read cookies — web frontend sends Bearer token | Added Bearer token check first, cookie as fallback |
| `orderController` crashed if product not found (`product.stock -= quantity` on null) | Added null check + `Math.max(0, ...)` |
| Wrong product API URL (`/get-products` → doesn't exist) | Fixed to `/get-all` |
| Wrong category URL (`/cat/` → 404) | Fixed to `/cat/get-all` |
| Order model required `image` field per item (crashes without it) | Made `image` optional with default `""` |
| Order model required `country` field but frontend didn't always send it | Added `default: "India"` |
| `isAdmin` only checked `role !== "admin"` — fails for numeric role `1` | Added `role !== 1` check |
| `history.back()` doesn't work in SPA | Replaced with custom `pageHistory` stack |
| Typo: `import from "../utils/Features.js"` (capital F) | Fixed to `features.js` |
