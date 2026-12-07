import React from "react";
import { Link } from "react-router-dom";
import "../services/Services.css";
import content from "./content";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";

function Vci(props) {
  const theme = props.theme;
  const { offer, inputs, cta } = content;

  const sectionTitle = (title) => (
    <h2
      className="services-section-title"
      style={{ color: theme.text, borderTop: `2px solid ${theme.highlight}` }}
    >
      {title}
    </h2>
  );

  const card = (title, children) => (
    <div
      className="standalone-card"
      key={title}
      style={{
        backgroundColor: theme.compImgHighlight,
        borderTop: `4px solid ${theme.highlight}`,
      }}
    >
      <h3 style={{ color: theme.text }}>{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="services-main">
      <Header theme={theme} />

      <div className="services-body-div">
        <Fade bottom duration={1000} distance="20px">
          <h1 className="services-title" style={{ color: theme.text }}>
            {content.title}
          </h1>
          <p
            className="services-subtitle"
            style={{ color: theme.secondaryText }}
          >
            {content.subtitle}
          </p>
        </Fade>

        <Fade bottom duration={1000} distance="20px">
          {sectionTitle(offer.title)}
          <div className="services-standalone-grid">
            {offer.products.map((p) =>
              card(
                p.name,
                <>
                  {p.delay && (
                    <p style={{ color: theme.text }}>
                      <strong>{p.delay}</strong>
                    </p>
                  )}
                  <p style={{ color: theme.secondaryText }}>{p.text}</p>
                </>
              )
            )}
          </div>
          <p
            className="services-subtitle"
            style={{ color: theme.secondaryText, margin: "30px auto 0" }}
          >
            {offer.requests} {offer.signature} {offer.reference} {offer.quote}
          </p>
        </Fade>

        <Fade bottom duration={1000} distance="20px">
          {sectionTitle(inputs.title)}
          <ul
            className="services-subtitle"
            style={{
              color: theme.secondaryText,
              textAlign: "left",
              marginBottom: 0,
            }}
          >
            {inputs.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Fade>

        <Fade bottom duration={1000} distance="20px">
          <div className="services-cta">
            <h2 style={{ color: theme.text }}>{cta.title}</h2>
            <p style={{ color: theme.secondaryText }}>{cta.text}</p>
            <Link
              to="/work-with-me?service=hydraulic-compatibility"
              className="main-button services-cta-button"
              style={{
                color: theme.body,
                backgroundColor: theme.text,
                border: `solid 1px ${theme.text}`,
              }}
            >
              {cta.button}
            </Link>
          </div>
        </Fade>
      </div>

      <Footer theme={theme} />
      <TopButton theme={theme} />
    </div>
  );
}

export default Vci;
