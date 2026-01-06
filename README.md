# VELO - Premium Social Shopping Platform (v2.0)

Welcome to **Velo**, an innovative hackathon project that reimagines online shopping. Built with **Advanced React**, Velo is a premium, affordable shopping platform with a functional core: **Social Group Buying**, **Auth**, and **Global Currency**.

## 🚀 The Innovation: Social Group Buying
Velo solves the fast-fashion stigma by using **Collective Power**. 
- **Squad Buy**: Join a shopping squad to unlock limited-time wholesale prices.
- **Dynamic Pricing**: Prices update instantly based on your chosen currency (USD, ILS, ETB, EUR).

## ✨ New in Version 2.0
- **User Authentication**: Fully functional Sign In/Sign Up flow that persists your data and cart using LocalStorage.
- **Multi-Currency Support**: Switch between USD, Israeli Shekel, and Ethiopian Birr with live price conversions.
- **Full Checkout Flow**: A multi-step glassmorphic checkout process including shipping and payment simulation.
- **Product Detail Pages**: Explore products with full descriptions and social share capabilities.
- **How It Works**: A new educational section explaining the Squad-buying mechanic.

## 🛠️ Step-by-Step Creation (How I built this)

### 1. Project Expansion
I integrated `react-router-dom` to support a multi-page experience.
```bash
npm install react-router-dom
```

### 2. Global State & Persistence
Updated the `StoreContext` to handle:
- **Simulated Auth**: `login()` and `logout()` functions.
- **Persistence**: Cart and User data are automatically saved to `localStorage`.
- **Currency Engine**: A centralized conversion utility that updates the entire UI.

### 3. Component Architecture (V2)
- **Home**: Landing page with Hero and Product Grid.
- **ProductDetailPage**: Deep-dive into items with shareable links.
- **AuthPage**: Beautiful glassmorphic forms for onboarding.
- **CheckoutPage**: Structured flow from Shipping to Order Success.

## 💻 How to Run Locally

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   cd Velo
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📖 Code Commentary
- **`StoreContext.jsx`**: The "Central Bank" of the app. It handles the math for 4 different currencies.
- **`App.jsx`**: Orchestrates the routes using `BrowserRouter`.
- **`CheckoutPage.jsx`**: Demonstrates "AnimatePresence" from `framer-motion` for smooth step transitions.

---
**Hackathon Judging Criteria Addressed:**
- **Technology**: React Router, Context Persistence, Framer Motion, and Responsive CSS.
- **Completion**: A full e-commerce flow from discovery to purchase.
- **Learning**: Implementing complex multi-step forms and global price conversion logic.
