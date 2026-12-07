import { t, lang, otherLanguageUrl, rememberLanguage } from "../../i18n";
import React, { Component } from "react";
import "./Header.css";
import { Fade } from "react-reveal";
import { NavLink, Link } from "react-router-dom";
import { greeting, settings } from "../../portfolio.js";
import SeoHeader from "../seoHeader/SeoHeader";

const onMouseEnter = (event, color) => {
  const el = event.target;
  el.style.backgroundColor = color;
};

const onMouseOut = (event) => {
  const el = event.target;
  el.style.backgroundColor = "transparent";
};

class Header extends Component {
  render() {
    const theme = this.props.theme;
    const link = settings.isSplash ? "/splash" : "home";
    return (
      <div className="header-wrapper">
        <Fade top duration={1000} distance="20px">
          <SeoHeader />
          <div>
            <header className="header">
              <NavLink to={link} tag={Link} className="logo">
                <span className="logo-name" style={{ color: theme.text }}>
                  {greeting.logo_name}
                </span>
              </NavLink>
              {/* Phone/tablet only: keeps "Work with me" visible next to the menu icon */}
              <NavLink
                to="/work-with-me"
                tag={Link}
                className="header-cta header-cta-mobile"
                style={{
                  color: theme.body,
                  backgroundColor: theme.text,
                  border: `1px solid ${theme.text}`,
                }}
              >
                {t("Work with me")}
              </NavLink>
              <input className="menu-btn" type="checkbox" id="menu-btn" />
              <label className="menu-icon" htmlFor="menu-btn">
                <span className="navicon"></span>
              </label>
              <ul className="menu" style={{ backgroundColor: theme.body }}>
                <li>
                  <NavLink
                    to="/home"
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {t("Home")}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services"
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {t("Services")}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/portfolio"
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {t("Portfolio")}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/about"
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {t("About")}
                  </NavLink>
                </li>
                {/*<li>
                <NavLink
                  to="/projects"
                  tag={Link}
                  activeStyle={{ fontWeight: "bold" }}
                  style={{ color: theme.text }}
                  onMouseEnter={(event) => onMouseEnter(event, theme.highlight)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Projects
                </NavLink>
              </li>*/}
                {/*<li>
                <NavLink
                  to="/opensource"
                  tag={Link}
                  activeStyle={{ fontWeight: "bold" }}
                  style={{ color: theme.text }}
                  onMouseEnter={(event) => onMouseEnter(event, theme.highlight)}
                  onMouseOut={(event) => onMouseOut(event)}
                >
                  Open Source
                </NavLink>
              </li>*/}
                <li>
                  <NavLink
                    to="/contact"
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {t("Contact")}
                  </NavLink>
                </li>
                <li>
                  <a
                    href={otherLanguageUrl()}
                    hrefLang={lang === "it" ? "en" : "it"}
                    lang={lang === "it" ? "en" : "it"}
                    onClick={() =>
                      rememberLanguage(lang === "it" ? "en" : "it")
                    }
                    style={{ color: theme.text }}
                    onMouseEnter={(event) =>
                      onMouseEnter(event, theme.highlight)
                    }
                    onMouseOut={(event) => onMouseOut(event)}
                  >
                    {lang === "it" ? "English" : "Italiano"}
                  </a>
                </li>
                <li className="header-cta-item">
                  <NavLink
                    to="/work-with-me"
                    tag={Link}
                    className="header-cta"
                    style={{
                      color: theme.body,
                      backgroundColor: theme.text,
                      border: `1px solid ${theme.text}`,
                    }}
                  >
                    {t("Work with me")}
                  </NavLink>
                </li>
              </ul>
            </header>
          </div>
        </Fade>
      </div>
    );
  }
}
export default Header;
