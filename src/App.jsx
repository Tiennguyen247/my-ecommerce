// ===========================
// APP.JSX
// The root component. Sets up routing and wraps everything in CartProvider.
// ===========================

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Layout components (always visible)
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Pages (change depending on URL)
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Admin from './pages/Admin';

function App() {
  return (
    // CartProvider wraps everything so all pages can access the cart
    <CartProvider>
      {/* Router enables URL-based navigation */}
      <Router>
        {/* Header is always shown at the top */}
        <Header />

        {/* Main content area changes based on the URL */}
        <main>
          <Routes>
            {/* "/" → Home page */}
            <Route path="/" element={<Home />} />

            {/* "/product/123" → Product Detail page */}
            {/* :id is a URL parameter - we read it in ProductDetail.jsx */}
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* "/cart" → Shopping Cart page */}
            <Route path="/cart" element={<Cart />} />

            {/* "/admin" → Admin Dashboard page */}
            <Route path="/admin" element={<Admin />} />

            {/* Fallback for unknown URLs */}
            <Route path="*" element={
              <div style={{ textAlign: 'center', padding: '100px 20px' }}>
                <h1>404 — Page Not Found</h1>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            } />
          </Routes>
        </main>

        {/* Footer is always shown at the bottom */}
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
