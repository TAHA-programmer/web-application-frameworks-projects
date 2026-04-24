import { useState, useEffect } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close drawer on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={styles.wrap}>
        {/* ===== Top strip (Announcements + quick links line) ===== */}
        <div className={styles.top}>
          <div className="container">
            <div className={styles.topRow}>
              <div className={styles.ann}>
                <span className={styles.icon}>📢</span>
                <span className={styles.label}>Announcements :</span>
                <a href="#" className={styles.annLink}>
                  Circulars
                </a>
              </div>

              {/* Quick links with dropdowns on CMS & Affiliated */}
              <nav className={styles.quick} aria-label="Utility">
                {/* CMS dropdown */}
                <div className={styles.dd}>
                  <button
                    className={styles.ddToggle}
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    CMS
                  </button>
                  <div className={styles.ddMenu} role="menu">
                    <a role="menuitem" href="#">Faculty Login</a>
                    <a role="menuitem" href="#">Students Login</a>
                    <a role="menuitem" href="#">Staff login</a>
                    <a role="menuitem" href="#">Instructions for Online Payment</a>
                  </div>
                </div>

                <a href="#">HMS</a>
                <a href="#">ORIC</a>
                <a href="#">QEC</a>

                {/* Affiliated dropdown */}
                <div className={styles.dd}>
                  <button
                    className={styles.ddToggle}
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    Affiliated
                  </button>
                  <div className={styles.ddMenu} role="menu">
                    <a role="menuitem" href="#">ICT Colleges</a>
                    <a role="menuitem" href="#">Institutes</a>
                  </div>
                </div>

                <a href="#">Research Repository</a>
                <a href="#">Downloads</a>
                <a href="#">Library</a>
              </nav>
            </div>
          </div>
        </div>

        {/* ===== Main navy bar ===== */}
        <div className={styles.bar}>
          <div className="container">
            <div className={styles.row}>
              {/* brand */}
              <div className={styles.brand}>
                <img className={styles.logo} src="/logo.png" alt="QAU" />
              </div>

              {/* primary nav with tiny subtitles */}
              <nav className={styles.nav} aria-label="Primary">
                <a href="#">
                  <span className={styles.navMain}>QAU</span>
                  <span className={styles.navSub}>about us</span>
                </a>
                <a href="#">
                  <span className={styles.navMain}>ADMINISTRATION</span>
                  <span className={styles.navSub}>offices @qau</span>
                </a>
                <a href="#">
                  <span className={styles.navMain}>FACULTIES</span>
                  <span className={styles.navSub}>programmes</span>
                </a>
                <a href="#">
                  <span className={styles.navMain}>ADMISSIONS</span>
                  <span className={styles.navSub}>@QAU</span>
                </a>
                <a href="#">
                  <span className={styles.navMain}>EXAMINATIONS</span>
                  <span className={styles.navSub}>controller office</span>
                </a>
                <a href="#">
                  <span className={styles.navMain}>LIFE AT CAMPUS</span>
                  <span className={styles.navSub}>student affairs</span>
                </a>
              </nav>

              {/* green bar with hamburger that opens the drawer */}
              <button
                className={styles.drawerBtn}
                aria-label="Open quick links"
                onClick={() => setOpen(true)}
              >
                <span className={styles.burger} />
                <span className={styles.burger} />
                <span className={styles.burger} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ===== overlay + right drawer ===== */}
      <div
        className={`${styles.sheetOverlay} ${open ? styles.open : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />
      <aside
        className={`${styles.sheet} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Quick links"
      >
        <div className={styles.sheetHead}>
          <div className={styles.sheetBrand}>
            <img src="/stats.jpg" alt="QAU" />
            <div>
              <div className={styles.sheetTitle}>QAU</div>
              <div className={styles.sheetSub}>Quaid-i-Azam University</div>
            </div>
          </div>
          <button
            className={styles.sheetClose}
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className={styles.sheetBody}>
          <nav className={styles.sheetNav}>
            <a href="#">Alumni @QAU</a>
            <a href="#">QAU Mail</a>
            <a href="#">Jobs @QAU</a>
            <a href="#">QAU News</a>
            <a href="#">QAU Events</a>
            <a href="#">Microsoft Account (Already Registered !)</a>
            <a href="#">International Students</a>
            <a href="#">Welfare Society</a>
            <a href="#">Contact Us</a>
          </nav>
        </div>
      </aside>
    </>
  );
}
