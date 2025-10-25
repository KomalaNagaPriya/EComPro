# 🛒 EComPro - Modern E-Commerce Platform

## 🤖 AI-Assisted Development

EComPro was built using **AI-powered tools** to enhance productivity and code quality:

- **Cursor AI** – Used for intelligent code completion, refactoring, and UI component scaffolding.
- **claude-4.5-sonnet model** – Assisted in generating Redux slice logic, API layer structure, and documentation drafts.
- **ChatGPT (GPT-5)** – Used for code optimization, troubleshooting, and architectural guidance.


A full-featured, modern e-commerce application built with React, Redux Toolkit, and Vite.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.2.7-purple)
![Vite](https://img.shields.io/badge/Vite-5.4.8-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🛍️ Shopping Experience
- **Product Catalog** - Browse products with search, filter, and sort
- **Product Details** - Comprehensive product information with reviews
- **Shopping Cart** - Add, remove, and adjust quantities
- **Wishlist** - Save favorite products for later
- **Checkout Flow** - Complete order placement system
- **Order History** - View past orders

### 👤 User Features
- **Modal Authentication** - Seamless login/signup experience
- **User Profile** - Profile dropdown with quick access
- **Protected Routes** - Secure access to cart, wishlist, and orders
- **Session Persistence** - State saved across browser sessions

### 🎨 User Experience
- **Responsive Design** - Works on all devices
- **Skeleton Loaders** - Better perceived performance
- **Smooth Animations** - Polished UI transitions
- **Scroll to Top** - Auto-scroll on navigation + floating button
- **Error Boundaries** - Graceful error handling
- **Search Debouncing** - Optimized search performance

### ⭐ Reviews & Ratings
- **Product Reviews** - Write and read product reviews
- **Star Ratings** - Rate products 1-5 stars
- **Review Management** - Edit and delete your reviews
- **Average Ratings** - See aggregated ratings

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ecompro.git
cd ecompro

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
ecompro/
├── src/
│   ├── components/          # Reusable components
│   │   ├── LoginModal.jsx
│   │   ├── SignupModal.jsx
│   │   ├── ProductRating.jsx
│   │   ├── ProductReviews.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ...
│   ├── pages/               # Page components
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── ...
│   ├── features/            # Redux slices
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── products/
│   │   ├── wishlist/
│   │   └── reviews/
│   ├── contexts/            # React contexts
│   │   └── AuthContext.jsx
│   ├── hooks/               # Custom hooks
│   │   └── useDebounce.js
│   ├── store/               # Redux store
│   │   └── index.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Tech Stack

### Core
- **React 18.3** - UI library
- **Redux Toolkit 2.2** - State management
- **React Router 6** - Routing
- **Vite 5** - Build tool & dev server

### Libraries
- **Axios** - HTTP client
- **React Query** - Server state management (installed)
- **FontAwesome** - Icons
- **LocalStorage** - State persistence

### Development
- **Vite** - Lightning fast HMR
- **React StrictMode** - Development checks
- **ESM** - Modern module system

## 📖 Key Features Explained

### State Management
The app uses Redux Toolkit with persistence:
```javascript
// State automatically saves to localStorage
// Restored on page load
- Cart items
- User authentication
- Wishlist items
- Product reviews
```

### Authentication
Modal-based authentication system:
```javascript
// Use anywhere in the app
import { useAuth } from './contexts/AuthContext'

const { openLogin, openSignup } = useAuth()
```

### Protected Routes
```javascript
// Automatically triggers login modal for unauthenticated users
<Route path="/cart" element={
    <RequireAuth>
        <Cart />
    </RequireAuth>
} />
```

## 🎨 Styling

- **CSS Variables** - Consistent theming
- **No Inline Styles** - All styles in CSS
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Polished transitions

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔌 API Integration

Currently using [Fake Store API](https://fakestoreapi.com/) for product data:
```javascript
// Fetch products
GET https://fakestoreapi.com/products

// Fetch categories
GET https://fakestoreapi.com/products/categories
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run E2E tests (when implemented)
npm run test:e2e
```

## 📝 Development Guidelines

### Component Creation
```javascript
// Use functional components with hooks
import { useState, useEffect } from 'react'

export default function MyComponent() {
    const [state, setState] = useState(initialValue)
    
    useEffect(() => {
        // Side effects
    }, [dependencies])
    
    return <div>Component content</div>
}
```

### Redux Slice Pattern
```javascript
import { createSlice } from '@reduxjs/toolkit'

const mySlice = createSlice({
    name: 'myFeature',
    initialState: {},
    reducers: {
        // Reducer functions
    }
})
```

### Styling Convention
```css
/* Use semantic class names */
.component-name { }
.component-name-element { }
.component-name-modifier { }
```

## 🐛 Known Issues

- Authentication uses localStorage (see security note)
- No backend integration (mock data)
- Limited test coverage





