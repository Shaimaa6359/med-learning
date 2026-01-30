import styles from "./System.module.css";
function System({ key, title, icon, color }) {
  return (
    <div className={styles.item} style={{ backgroundColor: color }}>
      <span className={styles.icon}>{icon}</span>
      <h3>{title}</h3>
    </div>
  );
}
export default System;
