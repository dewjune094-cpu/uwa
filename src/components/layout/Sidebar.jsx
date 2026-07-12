import { useEffect, useMemo, useRef, useState } from "react";
import "./Sidebar.css";

export default function Sidebar({ isDark, themeButtonRef, onThemeToggle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [step, setStep] = useState("ask");
  const [question, setQuestion] = useState("");
  const [visibleLineIndex, setVisibleLineIndex] = useState(-1);
  const [finalFade, setFinalFade] = useState(false);
  const [browserData, setBrowserData] = useState({
    ip: "Unavailable",
    location: "Unavailable",
    isp: "Unavailable",
    coordinates: "Unavailable",
    device: "Unavailable",
    cpu: "Unavailable",
    memory: "Unavailable",
    browser: "Unavailable",
    language: "Unavailable",
    timezone: "Unavailable",
    connection: "Unavailable",
    time: "Unavailable",
  });

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsOpen(false);
      }
    };

    if (typeof document !== "undefined") {
      document.body.style.overflow = isMenuOpen || isOpen ? "hidden" : "";
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handleEscape);
      }
    };
  }, [isMenuOpen, isOpen]);

  const handleThemeToggle = (targetDark, toggleElement) => {
    if (!toggleElement || targetDark === isDark) return;
    onThemeToggle(toggleElement);
  };

  const collectBrowserData = () => {
    const connection = navigator.connection;
    const deviceLabel = navigator.userAgent.includes("Windows")
      ? "Windows"
      : navigator.userAgent.includes("Mac")
        ? "macOS"
        : navigator.userAgent.includes("Linux")
          ? "Linux"
          : "Unknown";

    const browserLabel =
      navigator.userAgentData?.brands?.map((item) => item.brand).join(" / ") ||
      navigator.userAgent.match(/(Edg|Chrome|Firefox|Safari|OPR|Brave)\/[^\s]+/i)?.[1] ||
      "Unknown browser";

    const now = new Date();
    const timeLabel = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    setBrowserData((prev) => ({
      ...prev,
      device: deviceLabel || "Unavailable",
      cpu: navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : "Unavailable",
      memory: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "Unavailable",
      browser: browserLabel || "Unavailable",
      language: navigator.language || "Unavailable",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unavailable",
      connection: connection?.effectiveType || connection?.type || "Unavailable",
      time: timeLabel || "Unavailable",
      ip: prev.ip || "Unavailable",
      location: prev.location || "Unavailable",
      isp: prev.isp || "Unavailable",
      coordinates: prev.coordinates || "Unavailable",
    }));

    fetch("https://api.ipify.org?format=json")
      .then((response) => response.json())
      .then((data) => {
        setBrowserData((prev) => ({ ...prev, ip: data.ip || "Unavailable" }));
      })
      .catch(() => {
        setBrowserData((prev) => ({ ...prev, ip: "Unavailable" }));
      });

    fetch("https://ipapi.co/json/")
      .then((response) => response.json())
      .then((data) => {
        const location = [data.city, data.region, data.country_name].filter(Boolean).join(", ") || "Unavailable";
        const coordinates = data.latitude && data.longitude ? `${data.latitude.toFixed(2)}, ${data.longitude.toFixed(2)}` : "Unavailable";

        setBrowserData((prev) => ({
          ...prev,
          location,
          isp: data.org || "Unavailable",
          coordinates,
        }));
      })
      .catch(() => {
        setBrowserData((prev) => ({
          ...prev,
          location: "Unavailable",
          isp: "Unavailable",
          coordinates: "Unavailable",
        }));
      });
  };

  useEffect(() => {
    collectBrowserData();
  }, []);

  const responseLines = useMemo(() => {
    return [
      "Before I answer, here is what your browser already shared the moment you opened this site:",
      `You are currently in ${browserData.location}.`,
      `Your public IP address is ${browserData.ip}.`,
      `You are connected through ${browserData.isp}.`,
      `Your approximate coordinates are around ${browserData.coordinates}.`,
      `You are on a ${browserData.device} device with ${browserData.cpu} and ${browserData.memory} of memory.`,
      `You are browsing with ${browserData.browser} set to ${browserData.language}.`,
      `Your timezone is ${browserData.timezone} and it is around ${browserData.time} where you are.`,
      `You are on a ${browserData.connection} connection.`,
      "None of this needed your permission.",
      "Your browser shares it with every website you open, automatically.",
      "So be mindful of what you click, and who you trust online.",
      "For your question i don't want to waste tokens on that, search for it yourself :)",
    ];
  }, [browserData]);

  useEffect(() => {
    let timer;
    let fadeTimer;
    if (step === "result") {
      if (visibleLineIndex === -1) {
        setVisibleLineIndex(0);
      } else if (visibleLineIndex < responseLines.length - 1) {
        timer = window.setTimeout(() => {
          setVisibleLineIndex((current) => current + 1);
        }, 3800);
      } else {
        // last line is visible: schedule a fade and then close
        fadeTimer = window.setTimeout(() => {
          setFinalFade(true);
        }, 3000);

        timer = window.setTimeout(() => {
          setIsOpen(false);
          setStep("ask");
          setFinalFade(false);
        }, 4200);
      }
    }
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fadeTimer);
    };
  }, [step, visibleLineIndex, responseLines.length]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!question.trim()) return;
    setStep("loading");
    setVisibleLineIndex(-1);
    setFinalFade(false);

    window.setTimeout(() => {
      setStep("result");
    }, 1800);
  };

  const ThemeContact = ({ mobile = false }) => (
    <div className={mobile ? "mobile-sidebar-bottom" : "sidebar-bottom"} onClick={mobile ? (event) => event.stopPropagation() : undefined}>
      <div ref={mobile ? undefined : themeButtonRef} className="theme-toggle__selector" role="group" aria-label="Theme toggle">
        <span className="theme-toggle__monitor" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
            <path d="M8 20h8" />
            <path d="M12 16v4" />
          </svg>
        </span>

        <button type="button" className={`theme-toggle__item ${!isDark ? "active" : ""}`} aria-pressed={!isDark} aria-label="Switch to light mode" onClick={(event) => handleThemeToggle(false, event.currentTarget.closest(".theme-toggle__selector"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M4.93 19.07l1.41-1.41" /><path d="M17.66 6.34l1.41-1.41" />
          </svg>
        </button>

        <span className="theme-toggle__divider" aria-hidden="true" />

        <button type="button" className={`theme-toggle__item ${isDark ? "active" : ""}`} aria-pressed={isDark} aria-label="Switch to dark mode" onClick={(event) => handleThemeToggle(true, event.currentTarget.closest(".theme-toggle__selector"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
          </svg>
        </button>
      </div>

      <p>For work, collab &<br />everything else, reach me at</p>
      <div className="email">✉ yatar123aljune@gmail.com</div>
    </div>
  );

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-topbar">
          <div className="logo">Aljune Yatar</div>
          <button
            type="button"
            className={`mobile-nav-toggle ${isMenuOpen ? "is-open" : ""}`}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {isMenuOpen && (
          <div className="mobile-nav-panel" role="dialog" aria-modal="true" onClick={() => setIsMenuOpen(false)}>
            <div className="mobile-nav-panel-header" onClick={(event) => event.stopPropagation()}>
              <div className="mobile-nav-brand">Aljune Yatar</div>
              <button type="button" className="mobile-nav-close" aria-label="Close navigation" onClick={() => setIsMenuOpen(false)}>×</button>
            </div>
            <nav className="mobile-nav-list" onClick={(event) => event.stopPropagation()}>
              <div className="mobile-nav-group mobile-nav-pages">
                <a href="#projects-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#projects-page"; setIsMenuOpen(false); }}>Projects</a>
                <a href="#full-history-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#full-history-page"; setIsMenuOpen(false); }}>Experience</a>
                <a href="#stack-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#stack-page"; setIsMenuOpen(false); }}>Stack</a>
                <a href="#certifications-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#certifications-page"; setIsMenuOpen(false); }}>Certifications</a>
                <a href="#gallery">Gallery</a>
                <button type="button" className="mobile-nav-ask" onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}>
                  <span>ask anything</span><span className="mobile-nav-keys" aria-hidden="true">Alt + K</span>
                </button>
              </div>
            </nav>
            <ThemeContact mobile />
          </div>
        )}

        <nav className={`sidebar-nav ${isMenuOpen ? "is-open" : ""}`}>
          <a href="#projects-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#projects-page"; setIsMenuOpen(false); }}>Projects</a>
          <a href="#full-history-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#full-history-page"; setIsMenuOpen(false); }}>Experience</a>
          <a href="#stack-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#stack-page"; setIsMenuOpen(false); }}>Stack</a>
          <a href="#certifications-page" onClick={(event) => { event.preventDefault(); window.location.hash = "#certifications-page"; setIsMenuOpen(false); }}>Certifications</a>
          <button type="button" className="nav-link sidebar-ask-btn" onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}>
            <div className="nav-divider" aria-hidden="true" />
            <div className="sidebar-ask-row">
              <span className="ask-text">Ask me anything</span>
              <span className="sidebar-nav-keys" aria-hidden="true"><span className="key">Alt</span><span className="plus">+</span><span className="key">K</span></span>
            </div>
          </button>
        </nav>

        {isOpen && (
          <div className="overlay" role="dialog" aria-modal="true">
            {step === "ask" && (
              <div className="overlay-text-block">
                <p className="overlay-main">What do you want to ask?</p>
                <form className="overlay-form" onSubmit={handleSubmit}>
                  <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        handleSubmit(event);
                      }
                    }}
                    placeholder="Type your question…"
                    rows="1"
                  />
                </form>
              </div>
            )}

            {step === "loading" && (
              <div className="overlay-text-block">
                <div className="loading-state">
                  <p className="loading-text">
                    <span>analyzing…</span>
                  </p>
                  <div className="loader" aria-hidden="true">
                    <div className="jimu-primary-loading" />
                  </div>
                </div>
              </div>
            )}

            {step === "result" && (
              <div className="overlay-text-block result-block">
                        <p className={`result-line line-fade ${finalFade ? "fade-out" : ""}`}>
                          {visibleLineIndex >= 0 ? responseLines[visibleLineIndex] : ""}
                        </p>
              </div>
            )}
          </div>
        )}

        <ThemeContact />
      </aside>

    </>
  );
}