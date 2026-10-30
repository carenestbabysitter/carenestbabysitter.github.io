import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import BabysitterDetails from "./BabysitterDetails";
import AdminPanel from "./AdminPanel";
import AvailableBabysitters from "./AvailableBabysitters";
import EditProfile from "./EditProfile";
import MyProfile from "./MyProfile";
import Home from "./Home"; // Login page component
import About from "./About"; // About page component
import Contact from "./Contact"; // Contact page component
import Services from "./Services"; // Services page component
import Bookings from "./Bookings";
import Policies from "./Policies";
import Blacklist from "./Blacklist";
import AccountSecurity from "./AccountSecurity";
import PasswordRecovery from "./PasswordRecovery";
import SEO from "./SEO";
import careNestLogo from "./logo.svg";
import "./App.css";
import "./theme.css";
import "./i18n";

function SiteHeader() {
  const { t, i18n } = useTranslation();
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const isArabic = (i18n.resolvedLanguage || i18n.language)?.startsWith("ar");

  useEffect(() => {
    const syncRole = () => setRole(localStorage.getItem("role"));
    window.addEventListener("auth-change", syncRole);
    return () => window.removeEventListener("auth-change", syncRole);
  }, []);

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
    window.location.assign(import.meta.env.BASE_URL);
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className={menuOpen ? "app-header menu-open" : "app-header"}>
      <Link className="brand" to="/">
        <img className="brand-logo" src={careNestLogo} alt="" aria-hidden="true" />
        <span>{t("brandName")}</span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={isArabic ? "القائمة" : "Menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
      </button>

      <nav id="primary-navigation" className="app-nav" aria-label={t("mainNavigation")}>
        <div className="nav-group nav-primary">
          <NavLink className={navClass} to="/" end>{t("home")}</NavLink>
          <NavLink className={navClass} to="/about">{t("aboutus")}</NavLink>
          <NavLink className={navClass} to="/services">{t("services")}</NavLink>
          <NavLink className={navClass} to="/policies">{t("communityPolicies")}</NavLink>
          <NavLink className={navClass} to="/blacklist">{t("blacklistTitle")}</NavLink>
          <NavLink className={navClass} to="/contact">{t("contactus")}</NavLink>
        </div>
        <div className="nav-group nav-account">
          {role === "user" && <>
            <NavLink className={navClass} to="/available-babysitters">{t("findCare")}</NavLink>
            <NavLink className={navClass} to="/bookings">{t("myBookings")}</NavLink>
          </>}
          {role === "babysitter" && <>
            <NavLink className={navClass} to="/bookings">{t("bookingRequests")}</NavLink>
            <NavLink className={navClass} to="/my-profile">{t("myProfile")}</NavLink>
            <NavLink className={navClass} to="/edit-profile">{t("editProfile")}</NavLink>
          </>}
          {role === "admin" && <NavLink className={navClass} to="/admin-panel">{t("adminPanel")}</NavLink>}
          {role && <NavLink className={navClass} to="/account-security">{t("accountSecurity")}</NavLink>}
          {!role && <>
            <NavLink className={navClass} to="/login">{t("login")}</NavLink>
            <Link className="nav-signup" to="/register">{t("register")}</Link>
          </>}
          {role && <button type="button" className="nav-logout" onClick={logout}>{t("logout")}</button>}
          <div className="language-switcher" role="group" aria-label="Language">
            <button type="button" className={isArabic ? "active" : ""} aria-pressed={isArabic} onClick={() => changeLanguage("ar")}>عربي</button>
            <button type="button" className={!isArabic ? "active" : ""} aria-pressed={!isArabic} onClick={() => changeLanguage("en")}>EN</button>
          </div>
        </div>
      </nav>
    </header>
  );
}

function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Link className="brand footer-brand" to="/">
          <img className="brand-logo" src={careNestLogo} alt="" aria-hidden="true" />
          <span>{t("brandName")}</span>
        </Link>
        <p className="footer-copy">© {new Date().getFullYear()} {t("brandName")}</p>
      </div>
    </footer>
  );
}

function App() {
  const { i18n } = useTranslation();
  const isArabic = (i18n.resolvedLanguage || i18n.language)?.startsWith("ar");

  return (
    <div id="Canvas" className="bg-img">
      <Router basename={import.meta.env.BASE_URL}>
        <SEO />
        <a className="skip-link" href="#main-content">{isArabic ? "تخطي إلى المحتوى" : "Skip to content"}</a>
        <SiteHeader />
        <div id="main-content" className="app-main" tabIndex={-1}>
        {/* Routes */}
        <Routes>
          <Route path="/" element={new URLSearchParams(window.location.search).has("token") ? <PasswordRecovery reset /> : <Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<PasswordRecovery />} />
          <Route path="/reset-password" element={<PasswordRecovery reset />} />
          <Route path="/account-security" element={<AccountSecurity />} />
          <Route path="/view-user/:id" element={<BabysitterDetails />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route
            path="/available-babysitters"
            element={<AvailableBabysitters />}
          />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/privacy" element={<Policies />} />
          <Route path="/blacklist" element={<Blacklist />} />
        </Routes>
        </div>
        <SiteFooter />
      </Router>
    </div>
  );
}

export default App;
