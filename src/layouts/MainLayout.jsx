import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect } from "react";

const titles = {
  "/": "Real Madrid fan web site",
  "/history": "History & Trophies",
  "/players": "Players",
  "/museum": "Museum",
  "/login": "Login",
};

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = titles[pathname] ?? "Real Madrid";
    document.title = `${pageTitle} | Real Madrid`;
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <div className="rm-container">
          <Navbar />
        </div>
      </header>

      <main className="flex-1">
        <div className="rm-container">
          <Outlet />
        </div>
      </main>
      <footer>
        <div className="rm-container">
          <Footer />
        </div>
      </footer>
    </div>
  );
}
