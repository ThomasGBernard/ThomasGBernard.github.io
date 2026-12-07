import { t } from "../../i18n";
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";
import {
  servicesHeader,
  services,
  servicesProcess,
  servicesScopeNote,
  servicesStandalone,
} from "../../portfolio";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";

function StatusBadge({ status, theme }) {
  const available = status.available;
  return (
    <span
      className="service-status"
      style={{
        color: available ? theme.body : theme.text,
        backgroundColor: available ? theme.text : "transparent",
        border: `1px solid ${theme.text}`,
      }}
    >
      {status.label}
    </span>
  );
}

function ServiceCard({ service, theme }) {
  return (
    <div
      className="service-card"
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
          <h3 style={{ color: theme.text }}>{service.title}</h3>
          <p className="service-tagline" style={{ color: theme.text }}>
            {service.tagline}
          </p>
        </div>
        <StatusBadge status={service.status} theme={theme} />
      </div>

      <p className="service-text" style={{ color: theme.secondaryText }}>
        {service.problem}
      </p>

      {service.diagnosis && (
        <div
          className="service-diagnosis"
          style={{
            backgroundColor: theme.body,
            color: theme.text,
            borderLeft: `3px solid ${theme.imageHighlight}`,
          }}
        >
          <span
            className="service-diagnosis-label"
            style={{ color: theme.imageHighlight }}
          >
            {t("The question I answer")}
          </span>
          {service.diagnosis}
        </div>
      )}

      <div className="service-columns">
        <div>
          <h4 style={{ color: theme.text }}>{t("What you receive")}</h4>
          <ul style={{ color: theme.secondaryText }}>
            {service.deliverables.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ color: theme.text }}>{t("What I need from you")}</h4>
          <ul style={{ color: theme.secondaryText }}>
            {service.inputs.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      </div>

      {service.link && (
        <p>
          <Link to={service.link.to} style={{ color: theme.text }}>
            {service.link.label}
          </Link>
        </p>
      )}
    </div>
  );
}

function Services(props) {
  const theme = props.theme;

  return (
    <div className="services-main">
      <Header theme={theme} />

      <div className="services-body-div">
        {/* ================= INTRO ================= */}
        <Fade bottom duration={1000} distance="20px">
          <h1 className="services-title" style={{ color: theme.text }}>
            {servicesHeader.title}
          </h1>
          <p
            className="services-subtitle"
            style={{ color: theme.secondaryText }}
          >
            {servicesHeader.description}
          </p>
        </Fade>

        {/* ================= SERVICE CARDS ================= */}
        <div className="services-list">
          {services.map((service) => (
            <Fade bottom duration={1000} distance="20px" key={service.id}>
              <ServiceCard service={service} theme={theme} />
            </Fade>
          ))}
        </div>

        {/* ================= STAND-ALONE WORK ================= */}
        {servicesStandalone && (
          <Fade bottom duration={1000} distance="20px">
            <h2
              className="services-section-title"
              style={{
                color: theme.text,
                borderTop: `2px solid ${theme.highlight}`,
              }}
            >
              {servicesStandalone.title}
            </h2>
            <p
              className="services-standalone-intro"
              style={{ color: theme.secondaryText }}
            >
              {servicesStandalone.text}
            </p>
            <div className="services-standalone-grid">
              {servicesStandalone.items.map((item) => (
                <div
                  className="standalone-card"
                  key={item.title}
                  style={{
                    backgroundColor: theme.compImgHighlight,
                    borderTop: `4px solid ${theme.highlight}`,
                  }}
                >
                  <i
                    className={`${item.icon} standalone-icon`}
                    style={{ color: theme.text }}
                  ></i>
                  <h3 style={{ color: theme.text }}>{item.title}</h3>
                  <p style={{ color: theme.secondaryText }}>{item.text}</p>
                  <p
                    className="standalone-applications"
                    style={{ color: theme.secondaryText }}
                  >
                    <strong style={{ color: theme.text }}>
                      {t("Applications:")}{" "}
                    </strong>
                    {item.applications}
                  </p>
                </div>
              ))}
            </div>
          </Fade>
        )}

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
