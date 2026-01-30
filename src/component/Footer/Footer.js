import styles from "./Footer.module.css";
import Download from "../Download/Download";
function Footer() {
  return (
    <div className={styles.footer} id="footer">
      <div className={styles.container}>
        <div className={styles.box}>
          <a className={styles.logo}>
            <img src="/logo.png" alt="Logo" />
          </a>
          <p>
            Learn from the best in the field. Our instructors are industry
            leaders and subject matter experts committed to your success.
          </p>
          <div className={styles.end}>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Our Feature</a>
              </li>
              <li>
                <a href="#">Trending Courses</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.box}>
          <h3>Get the App</h3>
          <Download className={styles.fnech} />
        </div>
      </div>
      <p>© 2021 Landify UI Kit. All rights reserve</p>
    </div>
  );
}
export default Footer;
