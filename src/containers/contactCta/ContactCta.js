import React from "react";
import { Link } from "react-router-dom";
import "./ContactCta.css";
import { contactCta, workWithMe } from "../../portfolio";

export default function ContactCta(props) {
  const theme = props.theme;
  return (
    <div
      className="cta-main"
      id="contact-cta"
      style={{ backgroundColor: theme.compImgHighlight }}
    >
      <h2 style={{ color: theme.text }}>{contactCta.title}</h2>
      <p style={{ color: theme.secondaryText }}>{contactCta.text}</p>
      <Link
        to="/work-with-me"
        className="cta-button"
        style={{ backgroundColor: theme.text, color: theme.body }}
      >
        {contactCta.button}
      </Link>
      <p className="cta-email" style={{ color: theme.secondaryText }}>
        {contactCta.emailLabel}{" "}
        <a href={`mailto:${workWithMe.email}`} style={{ color: theme.text }}>
          {workWithMe.email}
        </a>
      </p>
    </div>
  );
}
