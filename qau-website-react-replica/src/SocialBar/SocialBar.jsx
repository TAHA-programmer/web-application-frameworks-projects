import styles from "./SocialBar.module.css";

export default function SocialBar() {
  return (
    <aside className={styles.bar} aria-label="Social links">
      <a
        href="https://www.facebook.com/QAUIslamabadofficial/"
        className={`${styles.btn} ${styles.fb}`}
        aria-label="Facebook"
        target="_blank"
        rel="noreferrer"
      >
        {/* Facebook SVG */}
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="currentColor" d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.62.77-1.62 1.56v1.86h2.76l-.44 2.9h-2.32V22c4.78-.75 8.44-4.91 8.44-9.93Z"/>
        </svg>
      </a>

      <a
        href="https://x.com/QAU_Official"
        className={`${styles.btn} ${styles.x}`}
        aria-label="X"
        target="_blank"
        rel="noreferrer"
      >
        {/* X (Twitter) SVG */}
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M18.244 2H21L14.36 9.59 22 22h-6.244l-4.87-7.57L5.4 22H3l6.997-8.02L2 2h6.37l4.41 6.86L18.244 2Zm-2.19 18h1.74L7.993 4H6.19l9.864 16Z"/>
        </svg>
      </a>

      <a
        href="https://www.linkedin.com/school/quaid-i-azam-university-islamabad/?viewAsMember=true"
        className={`${styles.btn} ${styles.li}`}
        aria-label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        {/* LinkedIn SVG */}
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.851-3.037-1.853 0-2.136 1.446-2.136 2.941v5.665H9.352V9h3.413v1.561h.048c.476-.9 1.64-1.85 3.377-1.85 3.611 0 4.277 2.378 4.277 5.472v6.269zM5.337 7.433a2.064 2.064 0 1 1 0-4.129 2.064 2.064 0 0 1 0 4.129zM6.987 20.452H3.686V9h3.301v11.452z"/>
        </svg>
      </a>
    </aside>
  );
}
