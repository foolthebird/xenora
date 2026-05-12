import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductModal from "./components/ProductModal";
import Gateway from "./components/Gateway";
import Dashboard from "./components/Dashboard";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import Makepayment from "./components/Makepayment";

function App() {
  return (
    <Router>
      <div className="flex min-h-svh flex-1 flex-col bg-[var(--xp-void)] text-stone-100 font-inter antialiased">
        <Routes>
          {/* This is the home page */}
          <Route path="/" element={<Gateway />} />
          
          {/* Main app */}
          <Route path="/app" element={<Dashboard />} />
          
          {/* These are the sub-pages */}
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/checkout" element={<Makepayment />} />
          <Route path="/products" element={<ProductModal />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;