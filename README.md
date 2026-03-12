# 🛍️ ShopReact — Mini E-Commerce SPA

A beginner-friendly e-commerce Single Page Application built with **React + Vite**.

## 🌐 Live Demo
(https://my-ecommerce-jade-eta.vercel.app/)

---

## 📸 Screenshots
<img width="1918" height="968" alt="image" src="https://github.com/user-attachments/assets/e7b44c32-b00c-471d-9659-94ffe0d46851" />


---

## ✨ Features

- 🏠 **Home Page** — Browse all products with search, filter by category, sort, and pagination
- 📦 **Product Detail** — Full product info, quantity selector, add to cart, wishlist
- 🛒 **Shopping Cart** — Manage cart items, see order summary, checkout
- ⚙️ **Admin Panel** — CRUD operations: add, edit, delete products
- 💾 **Persistent Cart** — Cart is saved to localStorage (survives page refresh)
- ❤️ **Wishlist** — Save favorite products to localStorage
- 📱 **Responsive** — Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| React Router v6 | Client-side routing |
| FakeStoreAPI | Mock product data |
| CSS | Styling (no frameworks) |
| LocalStorage | Cart & wishlist persistence |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher) → [Download](https://nodejs.org)
- Git → [Download](https://git-scm.com)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/my-ecommerce.git

# 2. Go into the folder
cd my-ecommerce

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser. 🎉

---

## 📁 Project Structure

```
my-ecommerce/
├── src/
│   ├── assets/css/      # Global styles and variables
│   ├── components/
│   │   ├── common/      # Header, Footer, Loading, Toast
│   │   ├── product/     # ProductCard, ProductFilter, ProductPagination
│   │   ├── cart/        # CartItem, CartSummary, EmptyCart
│   │   └── admin/       # ProductForm, ProductTable, AdminStats
│   ├── context/         # CartContext (global cart state)
│   ├── pages/           # Home, ProductDetail, Cart, Admin
│   ├── services/        # API calls (api.js)
│   └── utils/           # constants, helpers, validators
```

---

## 📡 API

This project uses [FakeStoreAPI](https://fakestoreapi.com) as a mock backend.

| Endpoint | Method | Description |
|---|---|---|
| `/products` | GET | Get all products |
| `/products/:id` | GET | Get single product |
| `/products/category/:name` | GET | Filter by category |
| `/products` | POST | Create product (mock) |
| `/products/:id` | PUT | Update product (mock) |
| `/products/:id` | DELETE | Delete product (mock) |

> **Note:** POST/PUT/DELETE operations are mocked — FakeStoreAPI simulates responses but doesn't persist data.

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"** and import your repo
4. Leave all settings as default and click **Deploy**
5. Your site is live! 🎉

---

## 👤 Author

- **Tien** — [GitHub](https://github.com/YOUR_USERNAME)

---

## 📝 License

This project is for educational purposes.
