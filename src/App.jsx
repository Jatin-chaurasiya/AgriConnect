import React from "react";
import { BrowserRouter as Router, Routes, useLocation } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Global Components (Farmer & Public)
import Header from "./Components/Header";
import MainNav from "./Components/MainNav";
import Footer from "./Components/Footer";
import ChatWidget from "./Components/ChatWidget";

// Route Groups
import PublicRoutes from "./routes/PublicRoutes";
import FarmerRoutes from "./routes/FarmerRoutes";
import ProviderRoutes from "./routes/ProviderRoutes";
import AdminRoutes from "./routes/AdminRoutes";

const AppShell = () => {
  const location = useLocation();
  const isDedicatedPortal =
    location.pathname.startsWith("/provider") ||
    location.pathname.startsWith("/service-provider") ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {!isDedicatedPortal && (
        <>
          <Header />
          <MainNav />
        </>
      )}

      <Routes>
        {PublicRoutes()}
        {FarmerRoutes()}
        {ProviderRoutes()}
        {AdminRoutes()}
      </Routes>

      {!isDedicatedPortal && (
        <>
          <ChatWidget />
          <Footer />
        </>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
