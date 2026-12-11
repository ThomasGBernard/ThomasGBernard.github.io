import { t } from "../../i18n";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Services.css";
import {
  servicesHeader,
  services,
  servicesProcess,
  servicesScopeNote,
} from "../../portfolio";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";

function BulletList({ items, theme }) {
  return (
    <ul style={{ color: theme.secondaryText }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

// Content that opens on click
function Fold({ title, items, theme }) {
  return (
    <details className="service-fold">
      <summary style={{ color: theme.text }}>{title}</summary>
      <BulletList items={items} theme={theme} />
    </details>
  );
}

function ServiceFigure({ figure, theme }) {
  return (
    <figure className="service-figure">
      <img src={figure.image} alt={figure.alt} loading="lazy" />
      <figcaption style={{ color: theme.secondaryText }}>
        {figure.caption}
      </figcaption>
    </figure>
  );
}

function ServiceCard({ service, theme }) {
  const deliverables = (
    <>
      <h4 style={{ color: theme.text }}>{t("What you receive")}</h4>
      <BulletList items={service.deliverables} theme={theme} />
    </>
  );

  return (
    <div
      id={service.id}
      className={`service-card${service.compact ? " compact" : ""}`}
      style={{
        backgroundColor: theme.compImgHighlight,
        borderLeft: `5px solid ${theme.highlight}`,
      }}
    >
      <div className="service-card-head">
        <i
          className={`${service.icon} service-icon`}
          style={{ color: theme.text }}
        ></i>
        <div className="service-card-titles">
          <h2 style={{ color: theme.text }}>{service.title}</h2>
          <p
            className="service-audience"
            style={{ color: theme.secondaryText }}
          >
            {service.audience}
          </p>
        </div>
      </div>

      <div className={service.figure ? "service-body with-figure" : ""}>
        <div>
          {service.diagnosis && (
            <p className="service-question" style={{ color: theme.text }}>
              {service.diagnosis}
            </p>
          )}
          <p className="service-text" style={{ color: theme.secondaryText }}>
            {service.problem}
          </p>
          {!service.compact && deliverables}
        </div>
        {service.figure && (
          <ServiceFigure figure={service.figure} theme={theme} />
        )}
      </div>

      {service.compact && (
        <Fold
          title={t("What you receive")}
          items={service.deliverables}
          theme={theme}
        />
      )}
      <Fold
        title={t("What I need from you")}
        items={service.inputs}
        theme={theme}
      />

      <div className="service-actions">
        <Link
          to={`/work-with-me?service=${service.id}`}
          className="service-discuss"
          style={{ color: theme.text, border: `1px solid ${theme.text}` }}
        >
          {t("Discuss this service")} →
        </Link>
        {service.example.to ? (
          <Link to={service.example.to} style={{ color: theme.text }}>
            {service.example.label}
          </Link>
        ) : (
          <a href={service.example.href} style={{ color: theme.text }}>
            {service.example.label}
          </a>
        )}
      </div>
    </div>
  );
}

function Services(props) {
  const theme = props.theme;

  // Links such as /services#hydraulic-compatibility: cards exist only after render
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
  }, []);

  return (
    <div className="services-main">
      <Header theme={theme} />

      <div className="services-body-div">
        {/* ================= INTRO ================= */}
        <Fade bottom duration={1000} distance="20px">
          <h1 className="services-title" style={{ color: theme.text }}>
            {servicesHeader.title}
          </h1>
          <p className="services-headline" style={{ color: theme.text }}>
            {servicesHeader.headline}
          </p>
          <p className="services-area" style={{ color: theme.secondaryText }}>
            {servicesHeader.area}
          </p>
          <nav className="services-needs">
            {servicesHeader.needs.map((need) => (
              <a
                key={need.id}
                href={`#${need.id}`}
                style={{
                  color: theme.text,
                  backgroundColor: theme.compImgHighlight,
                  borderBottom: `3px solid ${theme.imageHighlight}`,
                }}
              >
                {need.label} ↓
              </a>
            ))}
          </nav>
        </Fade>

        {/* ================= SERVICE CARDS ================= */}
        <div className="services-list">
          {services.map((service) => (
            <Fade bottom duration={1000} distance="20px" key={service.id}>
              <ServiceCard service={service} theme={theme} />
            </Fade>
          ))}
        </div>

        {/* ================= HOW I WORK ================= */}
        <Fade bottom duration={1000} distance="20px">
          <h2
            className="services-section-title"
            style={{
              color: theme.text,
              borderTop: `2px solid ${theme.highlight}`,
            }}
          >
            {servicesProcess.title}
          </h2>
          <div className="services-process">
            {servicesProcess.steps.map((step, idx) => (
              <div
                className="process-step"
                key={idx}
                style={{ backgroundColor: theme.compImgHighlight }}
              >
                <span
                  className="process-number"
                  style={{ color: theme.body, backgroundColor: theme.text }}
                >
                  {idx + 1}
                </span>
                <h4 style={{ color: theme.text }}>{step.title}</h4>
                <p style={{ color: theme.secondaryText }}>{step.text}</p>
              </div>
            ))}
          </div>
        </Fade>

        {/* ================= CALL TO ACTION ================= */}
        <Fade bottom duration={1000} distance="20px">
          <div className="services-cta">
            <h2 style={{ color: theme.text }}>{servicesHeader.ctaTitle}</h2>
            <p style={{ color: theme.secondaryText }}>
              {servicesHeader.ctaText}
            </p>
            <Link
              to="/work-with-me"
              className="main-button services-cta-button"
              style={{
                color: theme.body,
                backgroundColor: theme.text,
                border: `solid 1px ${theme.text}`,
              }}
            >
              {servicesHeader.ctaButton}
            </Link>
          </div>
          <p
            className="services-scope-note"
            style={{ color: theme.secondaryText }}
          >
            {servicesScopeNote}
          </p>
        </Fade>
      </div>

      <Footer theme={theme} />
      <TopButton theme={theme} />
    </div>
  );
}

export default Services;
