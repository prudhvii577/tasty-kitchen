# Tasty Kitchen – Frontend Food Delivery Platform 🍔🍕🍛

> A modern, responsive, production-level **frontend-only food delivery web application** built with **React.js**, **React Router v7**, **Context API**, and modern **CSS3**. Inspired by modern food delivery platforms, but featuring completely original branding, responsive design tokens, realistic Indian culinary datasets, and rich client-side interactivity.

---

## 📌 Project Overview

**Tasty Kitchen** provides a comprehensive end-to-end food ordering experience entirely in the browser without any backend server or external database dependencies. All data is managed using rich structured local JavaScript datasets and persisted reactively using the browser's `localStorage`.

### Key Highlights
- **100% Frontend Only**: Zero backend, Node/Express, Python/Django, MySQL, or real payment gateways required.
- **Rich Multi-Cuisine Datasets**: 16+ detailed restaurants across Indian and international cuisines, 54+ dishes, 9 food categories, 10+ promo coupons, and 18+ customer reviews.
- **Interactive Simulations**: Live 5-stage order tracking progress simulator, dynamic coupon validation engine, restaurant conflict resolution modal, and customer review submission.
- **Production-Ready UI**: Responsive glassmorphism header, mobile bottom navigation bar, dish modal popups, floating toast alerts, and skeleton loaders.

---

## 🚀 Live Demo & Technologies Used

* **HTML5**: Semantic document layout (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`)
* **CSS3**: CSS Custom Properties (Tokens), Flexbox, CSS Grid, Glassmorphism, Responsive Media Queries, and Animations
* **JavaScript (ES6+)**: Arrow functions, destructuring, spread operators, array transformations (`map`, `filter`, `reduce`, `find`, `some`), async simulation
* **React.js (v19)**: Functional Components, Hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`, `useRef`)
* **React Router (v7)**: Client-side routing, URL Search Parameters (`useSearchParams`), dynamic route parameters (`useParams`), programatic navigation (`useNavigate`)
* **Lucide React**: Modern, scalable SVG iconography
* **Vite**: Ultra-fast next-generation frontend build tooling

---

## 📂 Project Structure

```text
tasty-kitchen/
├── index.html                   # HTML entry point with Google Fonts
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite build configuration
├── src/
│   ├── assets/                  # Brand assets and SVG icons
│   ├── components/
│   │   ├── common/              # Reusable UI primitives
│   │   │   ├── Navbar.jsx       # Responsive header with location & search
│   │   │   ├── Footer.jsx       # 4-column comprehensive footer
│   │   │   ├── MobileNav.jsx    # Sticky bottom navigation bar for mobile
│   │   │   ├── Toast.jsx        # Floating animated notification system
│   │   │   ├── Modal.jsx        # Accessible dialog backdrop with Esc listener
│   │   │   ├── Loader.jsx       # Custom spinner & skeleton loader cards
│   │   │   ├── EmptyState.jsx   # Friendly empty state illustrations
│   │   │   ├── Rating.jsx       # Tier-colored star rating badge
│   │   │   ├── VegBadge.jsx     # Green veg dot / Red non-veg triangle symbol
│   │   │   ├── QuantitySelector.jsx # [-] [qty] [+] quantity changer
│   │   │   └── ProtectedRoute.jsx   # Route guard redirecting to login
│   │   ├── cards/
│   │   │   ├── RestaurantCard.jsx   # Card with offers, heart icon & rating
│   │   │   ├── FoodCard.jsx         # Horizontal/Vertical dish card with Add CTA
│   │   │   ├── CategoryCard.jsx     # Circular food badge with hover zoom
│   │   │   ├── OfferCard.jsx        # Promo coupon card with 1-click copy
│   │   │   ├── OrderCard.jsx        # Past order card with status & reorder
│   │   │   └── ReviewCard.jsx       # Customer review card with verified badge
│   │   ├── restaurant/
│   │   │   ├── MenuCategory.jsx     # Category section with dish counter
│   │   │   ├── FoodModal.jsx        # Dish popup with ingredients & calories
│   │   │   └── ReviewModal.jsx      # Customer review submission dialog
│   │   ├── cart/
│   │   │   ├── CartItem.jsx         # Cart line item with quantity changer
│   │   │   ├── CouponBox.jsx        # Promo code input with instant validation
│   │   │   └── BillDetails.jsx      # Itemized bill breakdown & total
│   │   └── tracking/
│   │       └── OrderTimeline.jsx    # 5-step live order status progress bar
│   ├── context/
│   │   ├── AuthContext.jsx          # User profile, login/register, address book
│   │   ├── CartContext.jsx          # Cart items, coupon engine, totals, conflict logic
│   │   ├── FavoritesContext.jsx     # Bookmarked restaurant IDs & persistence
│   │   └── ToastContext.jsx         # Floating toast alert dispatcher
│   ├── data/
│   │   ├── restaurants.js           # 16+ realistic restaurant records
│   │   ├── foods.js                 # 54+ categorized food dishes
│   │   ├── categories.js            # 9 food categories (Biryani, Pizza, etc.)
│   │   ├── offers.js                # 10+ promotional coupons and rules
│   │   └── reviews.js               # 18+ customer testimonials
│   ├── pages/
│   │   ├── Home.jsx                 # Landing page with hero search & carousels
│   │   ├── Restaurants.jsx          # Listing page with multi-filter sidebar
│   │   ├── RestaurantDetails.jsx    # Restaurant menu, categories & review form
│   │   ├── SearchResults.jsx        # Universal search for foods & restaurants
│   │   ├── FoodDetails.jsx          # Dish detail page with recommendations
│   │   ├── Cart.jsx                 # Cart manager & bill calculator
│   │   ├── Checkout.jsx             # Address book picker & simulated payments
│   │   ├── OrderConfirmation.jsx    # Celebration page with generated order ID
│   │   ├── Orders.jsx               # Past order history from localStorage
│   │   ├── OrderDetails.jsx         # Live 5-stage order tracking simulator
│   │   ├── Favorites.jsx            # Saved favorite restaurants
│   │   ├── Offers.jsx               # Promo coupon gallery with 1-click copy
│   │   ├── Login.jsx                # 1-Click Demo login & validation
│   │   ├── Register.jsx             # User registration with field validation
│   │   ├── Profile.jsx              # User dashboard & Saved Addresses CRUD
│   │   └── NotFound.jsx             # Custom 404 error page
│   ├── utils/
│   │   ├── formatters.js            # Currency (₹), date and delivery formatters
│   │   └── validators.js            # Email, 10-digit phone and PIN validators
│   ├── App.jsx                      # Router & root provider tree
│   ├── main.jsx                     # React DOM root render
│   └── index.css                    # Design tokens & responsive styles
```

---

## 💡 How Key Features Work

### 1. Global Search Functionality (`/search`)
- Searches across multiple dimensions: **Restaurant Name**, **Cuisines**, **Locations**, **Dish Names**, **Descriptions**, **Ingredients**, and **Categories**.
- Provides a real-time tab switcher: **All Results**, **Restaurants Only**, and **Dishes Only** with live count badges.
- Features quick-click keyword suggestion pills (*"Biryani"*, *"Pizza"*, *"Butter Chicken"*).

### 2. Multi-Facet Filtering & Sorting (`/restaurants`)
- **Cuisine Filter**: Instant filtering by Biryani, South Indian, North Indian, Italian, Chinese, Burgers, Desserts, Beverages.
- **Rating Threshold**: 4.5+ Stars, 4.0+ Stars, 3.5+ Stars.
- **Price Brackets**: Under ₹200, ₹200–₹400, ₹400–₹600, ₹600+.
- **Delivery Time**: Under 30 mins, Under 45 mins, Under 60 mins.
- **Pure Veg Toggle**: Filters exclusively vegetarian restaurants.
- **Sorting Options**: Rating (High to Low), Delivery Speed (Fastest), Price (Low to High / High to Low).

### 3. Cart & Coupon Engine (`/cart`)
- **Restaurant Lock & Conflict Modal**: Detects if a user adds an item from a different restaurant than the current cart items, prompting a modal to confirm replacing or canceling.
- **Dynamic Calculations**:
  $$\text{Subtotal} = \sum (\text{item.price} \times \text{quantity})$$
  $$\text{Delivery Fee} = \begin{cases} ₹0 & \text{if Subtotal} \ge 500 \text{ or coupon is FREEDEL} \\ ₹40 & \text{otherwise} \end{cases}$$
  $$\text{Taxes (GST 5\%)} = \text{round}(\text{Subtotal} \times 0.05)$$
  $$\text{Grand Total} = \max(0, \text{Subtotal} + \text{Delivery Fee} + \text{Taxes} - \text{Discount})$$
- **Coupon Validation Engine**:
  - `TASTY10`: 10% discount up to ₹100 on min order ₹199.
  - `FIRST50`: Flat ₹50 discount on min order ₹249.
  - `FREEDEL`: Zero delivery charges on min order ₹199.
  - `FESTIVE20`: 20% discount up to ₹150 on min order ₹499.

### 4. Checkout & Order Generation (`/checkout`)
- Allows choosing from saved delivery addresses or creating a new address with validation.
- Payment method simulation: **Instant UPI**, **Credit/Debit Card (mock)**, or **Cash on Delivery**.
- Generates a unique randomized order ID (`TK-XXXXX`) upon submission.

### 5. Live Order Tracking Simulator (`/orders/:id`)
- Visual 5-stage progression timeline:
  1. `Order Placed`
  2. `Restaurant Confirmed`
  3. `Preparing Food`
  4. `Out for Delivery`
  5. `Delivered`
- Includes a **"⚡ Fast-Forward Status"** button so reviewers can simulate real-time lifecycle transitions.
- Shows simulated delivery partner details (*Suresh Kumar*, ★ 4.9) and mock calling action.

### 6. LocalStorage Persistence Schema
All client data is reactively synchronized to the browser's `localStorage`:
* `tasty_kitchen_cart`: Current cart items array.
* `tasty_kitchen_cart_restaurant`: Active restaurant object.
* `tasty_kitchen_coupon`: Applied coupon object.
* `tasty_kitchen_favorites`: Array of favorited restaurant IDs.
* `tasty_kitchen_orders`: Array of previous orders with full item details.
* `tasty_kitchen_user`: User profile information.
* `tasty_kitchen_addresses`: User's address book with default selection flags.
* `tasty_kitchen_custom_reviews`: User submitted restaurant reviews.

---

## 🛠️ Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18+ recommended)
* [npm](https://www.npmjs.com/)

### Step-by-Step Instructions

1. **Clone or Navigate to the project directory**:
   ```bash
   cd tasty-kitchen
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000` (or the port displayed in your terminal).

4. **Create a production build**:
   ```bash
   npm run build
   ```

5. **Preview the production build**:
   ```bash
   npm run preview
   ```

---

## 🔮 Future Improvements
* Integration with a REST / GraphQL backend (Node.js/Express, Python/FastAPI)
* Real payment gateway integration (Razorpay / Stripe)
* Real-time GPS location via Geolocation API and Google Maps / Leaflet integration
* WebSockets for real-time live rider location updates
* Push notifications for order status updates
