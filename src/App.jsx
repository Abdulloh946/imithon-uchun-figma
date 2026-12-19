import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminLayout from "./admin/AdminLayout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Compare from "./pages/Compare";
import PCBuilder from "./pages/PCBuilder";
import Checkout from "./pages/Checkout";
import InfoPage from "./pages/InfoPage";
import NotFound from "./pages/NotFound";
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import AdminProducts from "./admin/AdminProducts";
import AdminOrders from "./admin/AdminOrders";
import AdminCategories from "./admin/AdminCategories";
import AdminCustomers from "./admin/AdminCustomers";
import AdminMessages from "./admin/AdminMessages";
import AdminSettings from "./admin/AdminSettings";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function StoreShell({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <StoreShell>
              <Home />
            </StoreShell>
          }
        />
        <Route
          path="/products"
          element={
            <StoreShell>
              <Products />
            </StoreShell>
          }
        />
        <Route
          path="/categories"
          element={
            <StoreShell>
              <Products />
            </StoreShell>
          }
        />
        <Route
          path="/product/:id"
          element={
            <StoreShell>
              <ProductDetail />
            </StoreShell>
          }
        />
        <Route
          path="/cart"
          element={
            <StoreShell>
              <Cart />
            </StoreShell>
          }
        />
        <Route
          path="/wishlist"
          element={
            <StoreShell>
              <Wishlist />
            </StoreShell>
          }
        />
        <Route
          path="/compare"
          element={
            <StoreShell>
              <Compare />
            </StoreShell>
          }
        />
        <Route
          path="/pc-builder"
          element={
            <StoreShell>
              <PCBuilder />
            </StoreShell>
          }
        />
        <Route
          path="/checkout"
          element={
            <StoreShell>
              <Checkout />
            </StoreShell>
          }
        />
        <Route
          path="/about"
          element={
            <StoreShell>
              <InfoPage type="about" />
            </StoreShell>
          }
        />
        <Route
          path="/contact"
          element={
            <StoreShell>
              <InfoPage type="contact" />
            </StoreShell>
          }
        />
        <Route
          path="/blog"
          element={
            <StoreShell>
              <InfoPage type="blog" />
            </StoreShell>
          }
        />
        <Route
          path="/faq"
          element={
            <StoreShell>
              <InfoPage type="faq" />
            </StoreShell>
          }
        />
        <Route
          path="/login"
          element={
            <StoreShell>
              <InfoPage type="login" />
            </StoreShell>
          }
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
        <Route
          path="*"
          element={
            <StoreShell>
              <NotFound />
            </StoreShell>
          }
        />
      </Routes>
    </>
  );
}
