import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import { appConfig } from "../../config";
import "./Layout.css";

const FLOATING_SYMBOLS = ["∑", "π", "√", "∫", "Δ", "∞", "²", "³", "×", "÷"];

export default function Layout() {
  return (
    <div className="layout-wrapper">
      {/* Floating Math Symbols Background */}
      <div className="floating-symbols-container" aria-hidden="true">
        {FLOATING_SYMBOLS.map((symbol, index) => (
          <span key={index} className="floating-symbol">
            {symbol}
          </span>
        ))}
        {/* Author credit floating in background */}
        <span className="floating-symbol floating-author">
          {appConfig.floatingName}
        </span>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Page Content */}
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
}
