# ECommerce Frontend - Client 🏪

This is the web client for the Maxi Market application, developed in **React** using **Vite** as a bundler and fast development environment.

---

## 🚀 Key Features

* **Welcome Screen & Catalog**: Fluid interface with a responsive product grid layout.
* **Dynamic Filters**: Real-time text search combined with select dropdowns to filter by brands and categories.
* **Product Details**: Comprehensive specification details for each item.
* **Authentication Simulation**: Login with mock JWT token stored in `localStorage`, supporting roles (Guest vs Admin).
* **Administration Console**: Interactive table where administrators can add new items, edit details, and delete products with direct calls to the backend API.
* **Premium & Interactive Design**: Structured using modern native CSS with variables, background blur effects (*glassmorphism*), and smooth transitions.

---

## 🛠️ Technologies & Libraries

* **Core**: React v18+ & Vite
* **Icons**: Lucide React
* **Styling**: Modern Vanilla CSS, highly modularized and responsive for mobile and desktop screens.
* **Linter**: Oxlint for static code analysis and optimization.

---

## ⚙️ Configuration & Execution

### Prerequisites
* [Node.js (v18 or higher)](https://nodejs.org/) and npm installed.
* Running backend server (typically at `http://localhost:5185`).

### Launch Steps
1. Install all required dependencies:
   ```bash
   npm install
   ```
2. Review or update the API base URL in [api.js](file:///d:/Downloads/ecommerce-master/ecommerce-master/ecommerce-frontend/src/api.js):
   ```javascript
   const API_BASE_URL = 'http://localhost:5185/api';
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open your browser at the indicated local address (usually `http://localhost:5173`).
