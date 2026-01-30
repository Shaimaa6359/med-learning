import styles from "./ContactUs.module.css";
import { FaWhatsapp } from "react-icons/fa";
function ContactUs() {
  return (
    <div className={styles.container} id="contactus">
      <div className={styles.box}>
        <h2>Keep in touch</h2>
        <p>
          Contact the administrator via WhatsApp to inquire or purchase courses.
        </p>
        <button>
          <FaWhatsapp />
          Contact with Admin
        </button>
      </div>
      <div className={styles.box}>
        <img src="\Lettering Contact Us with the support girl text.png"></img>
      </div>
    </div>
  );
}
export default ContactUs;
