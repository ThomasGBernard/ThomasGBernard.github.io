import React from "react";

// One card format for experience, education and training on the About page.
// Lines starting with "•" become list items; other lines stay paragraphs.
function toBlocks(lines) {
  const blocks = [];
  lines.forEach((raw) => {
    const text = raw.replace(/\n+$/, "").trim();
    if (!text) return;
    if (text.startsWith("•")) {
      const item = text.replace(/^•\s*/, "");
      const last = blocks[blocks.length - 1];
      if (last && last.type === "list") last.items.push(item);
      else blocks.push({ type: "list", items: [item] });
    } else {
      blocks.push({ type: "text", text });
    }
  });
  return blocks;
}

export default function AboutCard({
  title,
  organisation,
  organisationUrl,
  duration,
  location,
  logo,
  logoAlt,
  icon,
  lines,
  theme,
}) {
  const blocks = toBlocks(lines || []);
  return (
    <article className="about-card" style={{ background: theme.body }}>
      <div className="about-card-logo">
        {logo ? (
          <img src={logo} alt={logoAlt || ""} />
        ) : (
          <i className={icon || "fas fa-briefcase"} aria-hidden="true"></i>
        )}
      </div>
      <div className="about-card-body">
        <header className="about-card-header">
          <div>
            <h3 className="about-card-title" style={{ color: theme.text }}>
              {title}
            </h3>
            {organisation && (
              <p className="about-card-org" style={{ color: theme.text }}>
                {organisationUrl ? (
                  <a
                    href={organisationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {organisation}
                  </a>
                ) : (
                  organisation
                )}
              </p>
            )}
          </div>
          <div
            className="about-card-meta"
            style={{ color: theme.secondaryText }}
          >
            {duration && <p>{duration}</p>}
            {location && <p>{location}</p>}
          </div>
        </header>
        {blocks.map((block, i) =>
          block.type === "list" ? (
            <ul
              key={i}
              className="about-card-list"
              style={{ color: theme.text }}
            >
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          ) : (
            <p
              key={i}
              className="about-card-text"
              style={{ color: theme.text }}
            >
              {block.text}
            </p>
          )
        )}
      </div>
    </article>
  );
}
