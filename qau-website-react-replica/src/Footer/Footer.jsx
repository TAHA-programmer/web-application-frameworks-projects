import styles from "./Footer.module.css";

export default function Footer(){
  return (
    <footer className={styles.wrap}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <h4 className={styles.about}>About QAU</h4>
            <p>Quaid-i-Azam University is an international seat of higher, advance, intellectual learning that…..</p>
            <a className={styles.read} href="#">READ MORE</a>
          </div>
          <div>
            <h4 className={styles.title}>Why QAU?</h4>
            <ul className={styles.links}>
              <li><a href="#">Vision</a></li>
              <li><a href="#">Mission</a></li>
              <li><a href="#">Fee Structure</a></li>
              <li><a href="#">Facilities @QAU</a></li>
              <li><a href="#">Core Values</a></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.title}>Information</h4>
            <ul className={styles.links}>
              <li><a href="#">Student Affairs</a></li>
              <li><a href="#">Boys Hostels – QAU</a></li>
              <li><a href="#">Scholarships</a></li>
              <li><a href="#">Admissions</a></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.title}>Contact Us</h4>
            <ul className={styles.contacts}>
              <li>🏫 Quaid-i-Azam University Islamabad, 45320, Pakistan.</li>
              <li>📞 +92-51 9064 0000</li>
              <li>✉️ info@qau.edu.pk</li>
              <li>🌐 qau.edu.pk</li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>© {new Date().getFullYear()} TAHA FAYYAZ. All Rights Reserved.</div>
      </div>
    </footer>
  );
}
