import React from "react";
import achievements from "./data/achievements.json";

/* ---------- small inline icons (no extra dependency) ---------- */

const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS = {
  trophy: (
    <Svg>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
    </Svg>
  ),
  medal: (
    <Svg>
      <path d="M8 3l4 7 4-7" />
      <circle cx="12" cy="15" r="5" />
      <path d="M12 13v4M10.5 14.5 12 13" />
    </Svg>
  ),
  code: (
    <Svg>
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </Svg>
  ),
  palette: (
    <Svg>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8.2-9-8.2Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10.5" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </Svg>
  ),
  chip: (
    <Svg>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </Svg>
  ),
};

/* ---------- helpers: work with the existing JSON, extras are optional ---------- */

// Optional JSON fields: "type" (trophy|medal|code|palette|chip) and "year".
const inferType = (item) => {
  if (item.type && ICONS[item.type]) return item.type;
  const s = `${item.title} ${item.description}`.toLowerCase();
  if (/olympiad|medal/.test(s)) return "medal";
  if (/codechef|coding|hackathon/.test(s)) return "code";
  if (/cultural|rangoli|dance|music|art\b/.test(s)) return "palette";
  if (/team|project|detection|innotech|trikon/.test(s)) return "chip";
  return "trophy";
};

const getYear = (item) => {
  if (item.year) return String(item.year);
  const m = `${item.title} ${item.description}`.match(/['’](\d{2})\b|\b(20\d{2})\b/);
  if (!m) return null;
  return m[2] || `20${m[1]}`;
};

// "Top 10 Teams - TRIKON 1.0 & InnoTech '23" -> headline + context
const splitTitle = (title) => {
  const parts = title.split(/\s[-–—]\s/);
  return { headline: parts[0], context: parts.slice(1).join(" – ") };
};

const Achievements = () => {
  return (
    <section className="achievements" id="achievements">
      <div className="section-head">
        <span className="path">GET /achievements</span>
        <h2>Achievements</h2>
        <span className="rule"></span>
      </div>

      <ul className="ach-grid" data-aos="fade-up">
        {achievements.map((item, index) => {
          const type = inferType(item);
          const year = getYear(item);
          const { headline, context } = splitTitle(item.title);

          return (
            <li className={`ach-card ach-${type}`} key={index}>
              <div className="ach-icon">{ICONS[type]}</div>

              <div className="ach-main">
                <div className="ach-top">
                  <h3>{headline}</h3>
                  {year && <span className="ach-year">{year}</span>}
                </div>

                {context && <p className="ach-context">{context}</p>}
                <p className="ach-desc">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Achievements;
