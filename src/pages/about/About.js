import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import AboutCard from "./AboutCard";
import "../experience/Experience.css";
import "./About.css";
import {
  about,
  experience,
  degrees,
  certifications,
  contactPageData,
} from "../../portfolio.js";
import { Fade } from "react-reveal";

const aboutBackground = require("../../assets/images/experience_mountain_web.jpg");
// Copy the file name into a local constant first: webpack's production build
// does not resolve an imported name used directly inside require(`...`).
const profileImagePath = contactPageData.contactSection.profile_image_path;
const profileImage = require(`../../assets/images/${profileImagePath}`);

const logoFor = (fileName) =>
  fileName ? require(`../../assets/images/${fileName}`) : null;

export default function About(props) {
  const theme = props.theme;
  const work = experience.sections.flatMap((s) => s.experiences);
  const training = certifications.certifications;
  return (
    <div className="experience-main">
      <Header theme={theme} />

      {/* ================= INTRO ================= */}
      <div className="basic-experience">
        <div
          className="experience-hero about-hero"
          role="img"
          aria-label={experience.heroImageAlt}
          style={{ "--experience-bg": `url(${aboutBackground})` }}
        >
          <Fade bottom duration={1000} distance="20px">
            <div className="about-hero-content">
              <img
                className="about-photo"
                src={profileImage}
                alt="Thomas Bernard"
              />
              <div className="experience-heading-text-div">
                <h1 className="experience-heading-text">{about.title}</h1>
                <h3 className="experience-heading-sub-text">
                  {about.subtitle}
                </h3>
                <p className="experience-header-detail-text">
                  {about.description}
                </p>
                <p className="about-languages">
                  <i className="fas fa-globe-europe"></i> {about.languagesText}
                </p>
              </div>
            </div>
          </Fade>
          {experience.heroImageCaption && (
            <span className="experience-hero-credit">
              {experience.heroImageCaption}
            </span>
          )}
        </div>
      </div>

      {/* ================= EXPERIENCE ================= */}
      <section className="about-section" id="experience">
        <h2 className="about-section-title" style={{ color: theme.text }}>
          {about.experienceTitle}
        </h2>
        <div className="about-card-list-wrap">
          {work.map((exp) => (
            <AboutCard
              key={exp.title + exp.duration}
              title={exp.title}
              organisation={exp.company}
              organisationUrl={exp.company_url}
              duration={exp.duration}
              location={exp.location}
              logo={logoFor(exp.logo_path)}
              icon="fas fa-solar-panel"
              lines={exp.description}
              theme={theme}
            />
          ))}
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section className="about-section" id="education">
        <h2 className="about-section-title" style={{ color: theme.text }}>
          {about.educationTitle}
        </h2>
        <div className="about-card-list-wrap">
          {degrees.degrees.map((degree) => (
            <AboutCard
              key={degree.title}
              title={degree.title}
              organisation={degree.subtitle.trim()}
              organisationUrl={degree.website_link}
              duration={degree.duration}
              logo={logoFor(degree.logo_path)}
              logoAlt={degree.alt_name}
              lines={degree.descriptions}
              theme={theme}
            />
          ))}
        </div>
      </section>

      {/* ================= TRAINING ================= */}
      {training.length > 0 && (
        <section className="about-section" id="training">
          <h2 className="about-section-title" style={{ color: theme.text }}>
            {about.trainingTitle}
          </h2>
          <div className="about-card-list-wrap">
            {training.map((cert) => (
              <AboutCard
                key={cert.title}
                title={cert.title}
                organisation={cert.subtitle.replace(/^-\s*/, "")}
                organisationUrl={cert.certificate_link}
                duration={cert.duration}
                logo={logoFor(cert.logo_path)}
                logoAlt={cert.alt_name}
                lines={cert.descriptions || []}
                theme={theme}
              />
            ))}
          </div>
        </section>
      )}

      <Footer theme={theme} />
      <TopButton theme={theme} />
    </div>
  );
}
