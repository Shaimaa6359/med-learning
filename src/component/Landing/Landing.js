import styles from "./landing.module.css";
import Download from "../Download/Download";
function Landing() {
  return (
    <div className={styles.landing}>
      <div className={styles.text}>
        <div className={styles.content}>
          <h1>All What you Need in One Place</h1>
          <p>
            Learn from the best in the field. Our instructors are industry
            leaders and subject matter experts committed to your success.
          </p>
          <div className={styles.compon}>
            <Download />
          </div>
          <div className={styles.image}>
            <img src="\landing1.png"></img>
            <img src="\landing2.png"></img>
            <img src="\landing3.png"></img>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Landing;
