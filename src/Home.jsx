import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import AdUnit from "./AdUnit";
import "./i18n";

function Home() {
  const { t } = useTranslation();
  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-visuals" aria-hidden="true">
          <img
            className="home-family-visual"
            src={`${import.meta.env.BASE_URL}imgs/Your_Image_Here.png`}
            alt=""
          />
          <img
            className="home-caregiver-visual"
            src={`${import.meta.env.BASE_URL}imgs/Layer_1.png`}
            alt=""
          />
        </div>

        <div className="home-copy">
          <img
            className="home-icons"
            src={`${import.meta.env.BASE_URL}imgs/Vector_Smart_Object_Doble_Clic_l.png`}
            alt=""
            aria-hidden="true"
          />
          <h1 id="home-title">{t("need-help")}</h1>
          <p>{t("homeIntro")}</p>
          <div className="home-cta">
            <Link className="cta-primary" to={role === "user" ? "/available-babysitters" : role ? "/bookings" : "/register"}>
              {role === "user" ? t("homeCtaBrowse") : role ? t("homeCtaBookings") : t("homeCtaStart")}
            </Link>
            <Link className="cta-secondary" to="/services">{t("homeCtaServices")}</Link>
          </div>
        </div>
      </section>

      <section className="container available-services home-how-it-works" aria-label={t("homeHowItWorksTitle")}>
        <h2>{t("homeHowItWorksTitle")}</h2>
        <div className="available-service-grid">
          <article className="available-service-card step-card">
            <span className="step-index" aria-hidden="true">1</span>
            <h3>{t("homeStep1Title").replace(/^\s*[0-9\u0660-\u0669]+\.\s*/, "")}</h3>
            <p>{t("homeStep1Desc")}</p>
          </article>
          <article className="available-service-card step-card">
            <span className="step-index" aria-hidden="true">2</span>
            <h3>{t("homeStep2Title").replace(/^\s*[0-9\u0660-\u0669]+\.\s*/, "")}</h3>
            <p>{t("homeStep2Desc")}</p>
          </article>
          <article className="available-service-card step-card">
            <span className="step-index" aria-hidden="true">3</span>
            <h3>{t("homeStep3Title").replace(/^\s*[0-9\u0660-\u0669]+\.\s*/, "")}</h3>
            <p>{t("homeStep3Desc")}</p>
          </article>
        </div>
      </section>

      <AdUnit />
    </main>
  );
}

export default Home;
