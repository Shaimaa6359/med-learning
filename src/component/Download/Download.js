import styles from "./Download.module.css";
import System from "../System/System";
import { FaAndroid } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { IoLogoWindows } from "react-icons/io";

function Download() {
  const myDownload = [
    {
      id: 1,
      icon: <FaAndroid />,
      title: "Download for Andriod",
      color: "#23B54A",
    },
    {
      id: 2,
      icon: <FaApple />,
      title: "Download for iOS",
      color: "#141414",
    },
    {
      id: 3,
      icon: <IoLogoWindows />,
      title: "Download for Windows",
      color: "#00A3FF",
    },
  ];
  const downloads = myDownload.map((download) => {
    return (
      <System
        key={download.id}
        icon={download.icon}
        title={download.title}
        color={download.color}
      />
    );
  });
  return <div className={styles.download}>{downloads}</div>;
}
export default Download;
