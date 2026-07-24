import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppNavbar from "./components/AppNavbar";

import Home from "./pages/Home";
import Products from "./pages/products";
import Contact from "./pages/Contact";
import Cart from "./pages/cart";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
function App() {
  return (
    <BrowserRouter>

      <AppNavbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;