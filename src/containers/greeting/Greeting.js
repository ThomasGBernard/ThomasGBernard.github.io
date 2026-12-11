import { t } from "../../i18n";
import React from "react";
import { Link } from "react-router-dom";
import "./Greeting.css";
import { greeting } from "../../portfolio";

const heroBackground = require("../../assets/images/home/hero_tagliamento_panorama.jpg");
const portrait = require("../../assets/images/home/field_portrait.jpg");

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <div className="greet-main" id="greeting">
      <div
        className="greeting-hero"
        role="img"
        aria-label={greeting.heroBackgroundAlt}
        style={{ "--hero-bg": `url(${heroBackground})` }}
      >
        <div>
          <div className="greeting-text-div">
            <p className="greeting-overline">{greeting.overline}</p>
            <h1 className="greeting-text">{greeting.title}</h1>
            <p className="greeting-text-p">{greeting.subTitle}</p>
            {greeting.international && (
              <div className="greeting-international">
                <span className="greeting-international-text">
                  <i className="fas fa-globe-europe"></i>{" "}
                  {greeting.international.text}
                </span>
                <span className="greeting-languages">
                  {greeting.international.languagesLine}
                </span>
              </div>
            )}
            <div className="button-greeting-div">
              <Link
                to="/work-with-me"
                className="main-button greeting-button"
                style={{
                  color: theme.text,
                  backgroundColor: "#ffffff",
                  border: "solid 1px #ffffff",
                }}
              >
                {t("Discuss your project")}
              </Link>
              <Link
                to="/services"
                className="main-button greeting-button"
                style={{
                  color: "#ffffff",
                  backgroundColor: "transparent",
                  border: "solid 1px #ffffff",
                }}
              >
                {t("See services")}
              </Link>
            </div>
          </div>
        </div>
        <img
          className="greeting-portrait"
          src={portrait}
          alt={t("Thomas Bernard taking measurements in a mountain river")}
        />
        {greeting.heroBackgroundCaption && (
          <span className="greeting-hero-credit">
            {greeting.heroBackgroundCaption}
          </span>
        )}
      </div>
    </div>
  );
}
