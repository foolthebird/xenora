import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import TrendingTitles from "./TrendingTitles";
import Hardware from "./Hardware";
import NexusChat from "./NexusChat";
import BirdBot from "./BirdBot";
import Underground from "./Underground";
import { UndergroundWarningModal } from "./UndergroundWarningModal";
import ProductModal from "./ProductModal";
import CartSidebar from "./CartSidebar";
import Navbar from "./Navbar";
import { saveCheckoutPayload } from "../lib/checkoutStorage";

function readStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(readStoredUser);
  const [undergroundWarningOpen, setUndergroundWarningOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const requestTab = (id) => {
    if (id === "underground") {
      if (activeTab === "underground") return;
      setUndergroundWarningOpen(true);
      return;
    }
    setActiveTab(id);
  };

  const confirmUnderground = () => {
    setUndergroundWarningOpen(false);
    setActiveTab("underground");
  };

  const cancelUnderground = () => {
    setUndergroundWarningOpen(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/signin");
  };

  const newLineId = () =>
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `ln-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const handleAddToCart = (product) => {
    const title = product.title || product.product_name || "Item";
    const price = Number(product.price ?? product.product_cost ?? 0);
    const img =
      product.img ||
      (typeof product.product_photo === "string" && product.product_photo.startsWith("http")
        ? product.product_photo
        : "") ||
      "";
    setCart((prev) => [
      ...prev,
      {
        ...product,
        lineId: newLineId(),
        title,
        price,
        img,
      },
    ]);
  };

  const handleOpenCheckoutWindow = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + Number(item.price ?? 0), 0);
    try {
      saveCheckoutPayload(cart, total);
    } catch {
      return;
    }
    const url = new URL("/checkout", window.location.origin).href;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) navigate("/checkout");
  };

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <TrendingTitles
            key={activeTab}
            onAddToCart={handleAddToCart}
            onOpenModal={handleOpenModal}
            activeTab={activeTab}
            searchQuery={searchQuery}
          />
        );
      case "consoles":
        return (
          <Hardware
            onAddToCart={handleAddToCart}
            onOpenModal={handleOpenModal}
            searchQuery={searchQuery}
          />
        );
      case "chat":
        return <NexusChat user={user} />;
      case "underground":
        return <Underground />;
      default:
        return (
          <TrendingTitles
            key={activeTab}
            onAddToCart={handleAddToCart}
            onOpenModal={handleOpenModal}
            activeTab={activeTab}
            searchQuery={searchQuery}
          />
        );
    }
  };

  return (
    <div className="flex h-dvh min-h-0 w-full overflow-hidden bg-slate-900 text-white">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={requestTab}
        user={user}
        onSignOut={handleSignOut}
      />
      <UndergroundWarningModal
        open={undergroundWarningOpen}
        onCancel={cancelUnderground}
        onConfirm={confirmUnderground}
      />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Navbar
          cart={cart}
          onOpenCart={() => setIsCartOpen(true)}
          user={user}
          onSignOut={handleSignOut}
          cartCount={cart.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <main className="custom-scrollbar relative z-0 flex-1 min-h-0 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        setCart={setCart}
        onInitializePayment={handleOpenCheckoutWindow}
      />
      <BirdBot />
    </div>
  );
};

export default Dashboard;
