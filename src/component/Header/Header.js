import styles from "./Header.module.css";
import { LiaFlagUsaSolid } from "react-icons/lia";
function Header() {
  return (
    <div className={styles.container}>
      <a className={styles.logo}>
        <img src="/logo.png" alt="Logo" />
      </a>
      <div className={styles.type}>
        <ul>
          <li>
            <a className={styles.active} href="#">
              Home
            </a>
          </li>
          <li>
            <a href="#">Our Feature</a>
          </li>
          <li>
            <a href="#trending">Trending Courses</a>
          </li>
          <li>
            <a href="#contactus">ContactUs</a>
          </li>
        </ul>
        <div className={styles.select}>
          <select className={styles.language}>
            <LiaFlagUsaSolid />
            <option value="English">English</option>
            <option value="Arabic">Arabic</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Header;
