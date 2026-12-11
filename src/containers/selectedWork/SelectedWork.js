import React from "react";
import { Link } from "react-router-dom";
import "./SelectedWork.css";
import { selectedWork } from "../../portfolio";

// Links starting with http, or pointing to static files (e.g. /oso/index.html),
// are plain <a> links; other paths are React Router pages.
function WorkLink({ item, theme }) {
  const style = { color: theme.imageHighlight };
  if (/^https?:/.test(item.link)) {
    return (
      <a
        className="work-link"
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
      >
        {item.linkText} ↗
      </a>
    );
  }
  if (/\.html$/.test(item.link)) {
    return (
      <a className="work-link" href={item.link} style={style}>
        {item.linkText} →
      </a>
    );
  }
  return (
    <Link className="work-link" to={item.link} style={style}>
      {item.linkText} →
    </Link>
  );
}

export default function SelectedWork(props) {
  const theme = props.theme;
  return (
    <div className="work-main" id="selected-work">
      <div>
        <h2 className="work-header" style={{ color: theme.text }}>
          {selectedWork.title}
        </h2>
        <p className="work-subheader" style={{ color: theme.secondaryText }}>
          {selectedWork.description}
        </p>
      </div>

      <div>
        <div
          className="work-case"
          style={{
            backgroundColor: theme.compImgHighlight,
            borderTop: `4px solid ${theme.imageHighlight}`,
          }}
        >
          <span className="work-tag" style={{ color: theme.secondaryText }}>
            {selectedWork.clientCase.tag}
          </span>
          <h3 style={{ color: theme.text }}>{selectedWork.clientCase.title}</h3>
          <div className="work-case-steps">
            {selectedWork.clientCase.steps.map((step) => (
              <div key={step.label}>
                <h4 style={{ color: theme.imageHighlight }}>{step.label}</h4>
                <p style={{ color: theme.secondaryText }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="work-grid">
        {selectedWork.data.map((item) => (
          <div key={item.id}>
            <div
              className="work-card"
              style={{ backgroundColor: theme.compImgHighlight }}
            >
              <div className="work-image-wrap">
                <img src={item.image} alt={item.imageAlt} />
              </div>
              <div className="work-body">
                <span
                  className="work-tag"
                  style={{ color: theme.secondaryText }}
                >
                  {item.tag}
                </span>
                <h3 style={{ color: theme.text }}>{item.title}</h3>
                <p style={{ color: theme.secondaryText }}>{item.text}</p>
                <WorkLink item={item} theme={theme} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="work-more">
        <Link
          to={selectedWork.moreLink.to}
          className="work-more-link"
          style={{ color: theme.text }}
        >
          {selectedWork.moreLink.text}
        </Link>
      </div>
    </div>
  );
}
