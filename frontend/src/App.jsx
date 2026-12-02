import { useEffect, useLayoutEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import CategoryShowcase from './components/CategoryShowcase';
import Collections from './components/Collections';
import About from './components/About';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Checkout from './pages/Checkout';
import PlaceOrder from './pages/PlaceOrder';
import OrderSuccess from './pages/OrderSuccess';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import PolicyPage from './pages/PolicyPage';
import Contact from './pages/Contact';
import LoginSignup from './pages/LoginSignup';
import './App.css';

function ScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const currentLocation = useRef({
    key: location.key,
    pathname: location.pathname,
    search: location.search
  });
  const restoringLocation = useRef(null);
  const navigationPending = useRef(false);
  const navigationTimeout = useRef(null);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const savePosition = () => {
      if (!navigationPending.current && currentLocation.current.key !== restoringLocation.current) {
        positions.current.set(currentLocation.current.key, window.scrollY);
      }
    };

    const captureNavigation = (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest('a[href^="#/"]');
      if (!link || (link.target && link.target !== '_self')) return;

      positions.current.set(currentLocation.current.key, window.scrollY);
      navigationPending.current = true;
      window.clearTimeout(navigationTimeout.current);
      navigationTimeout.current = window.setTimeout(() => {
        navigationPending.current = false;
      }, 1000);
    };

    window.addEventListener('scroll', savePosition, { passive: true });
    document.addEventListener('click', captureNavigation, true);
    return () => {
      window.removeEventListener('scroll', savePosition);
      document.removeEventListener('click', captureNavigation, true);
      window.clearTimeout(navigationTimeout.current);
    };
  }, []);

  useLayoutEffect(() => {
    const previous = currentLocation.current;
    if (previous.key !== location.key) {
      navigationPending.current = false;
      window.clearTimeout(navigationTimeout.current);
    }

    if (previous.key === location.key) {
      positions.current.set(location.key, window.scrollY);
    } else if (navigationType !== 'POP') {
      const previousPosition = positions.current.get(previous.key) ?? window.scrollY;
      positions.current.set(
        location.key,
        previous.pathname === location.pathname && previous.search === location.search
          ? previousPosition
          : 0
      );
    }
    currentLocation.current = {
      key: location.key,
      pathname: location.pathname,
      search: location.search
    };

    if (navigationType === 'POP') {
      const position = positions.current.get(location.key) ?? 0;
      restoringLocation.current = location.key;
      let resizeObserver;
      let timeoutId;
      let restored = false;

      const cleanup = () => {
        if (resizeObserver) resizeObserver.disconnect();
        if (timeoutId) window.clearTimeout(timeoutId);
        if (restoringLocation.current === location.key) {
          restoringLocation.current = null;
        }
      };

      const restore = () => {
        if (currentLocation.current.key !== location.key) {
          cleanup();
          return;
        }

        const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
        if (position <= maxScrollY) {
          window.scrollTo({ top: position, behavior: 'auto' });
          positions.current.set(location.key, position);
          restored = true;
          cleanup();
        }
      };

      restore();
      if (!restored) {
        resizeObserver = new ResizeObserver(restore);
        resizeObserver.observe(document.documentElement);
        resizeObserver.observe(document.body);
        timeoutId = window.setTimeout(() => {
          window.scrollTo({ top: position, behavior: 'auto' });
          positions.current.set(location.key, position);
          cleanup();
        }, 3000);
        return cleanup;
      }
    } else if (
      previous.pathname !== location.pathname ||
      previous.search !== location.search
    ) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.key, location.pathname, location.search, navigationType]);

  return null;
}

function AppLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {children}
      <Cart />
      <Footer />
    </div>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.4, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollRestoration />
          <Navbar />
          <AppLayout>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <CategoryShowcase />
                    <Products featured />
                    <Collections compact />
                  </>
                }
              />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<LoginSignup />} />
              <Route path="/policies/:slug" element={<PolicyPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/placeorder" element={<PlaceOrder />} />
              <Route path="/order/:id" element={<OrderSuccess />} />
            </Routes>
          </AppLayout>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
