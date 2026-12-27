import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home";
import History from "../pages/History";
import Players from "../pages/Players";
import PlayerDetail from "../pages/PlayerDetail";
import TrophyMuseum from "../pages/TrophyMuseum";
import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/players" element={<Players />} />
          <Route path="/squad/:id" element={<PlayerDetail />} />
          <Route path="/museum" element={<TrophyMuseum />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
