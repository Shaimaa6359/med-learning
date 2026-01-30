import System from "../System/System";
import styles from "./FeatureBlock.module.css";
import { FaAndroid } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { IoLogoWindows } from "react-icons/io";
import { IoCloudOffline } from "react-icons/io5";
import { CiCircleCheck } from "react-icons/ci";

function CompFeatureBlock({ key, image, children }) {
  return (
    <div className={styles.types}>
      <div className={styles.image}>
        <img src={image} alt="Feature" />
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}

function FeatureBlock() {
  const myButtoms = [
    { id: 1, icon: <FaAndroid />, color: "#23B54A" },
    { id: 2, icon: <FaApple />, color: "#141414" },
    { id: 3, icon: <IoLogoWindows />, color: "#00A3FF" },
  ];
  const myBlocks = [
    {
      id: 1,
      image: "/Group1.png",
      children: (
        <div>
          <span>always Ready to study</span>
          <h3>Choose your best Device To study</h3>
          <p>Now, you can select your suitable Device to study</p>
          <div className={styles.systems}>
            {myButtoms.map((buttom) => {
              return (
                <System
                  key={buttom.id}
                  icon={buttom.icon}
                  color={buttom.color}
                />
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: 2,
      image: (
        <div className={styles.imageStack}>
          <img src="/Rectangle2.png" className={styles.main} />
          <img src="/img-top.png" className={styles.top} />
          <img src="/img-small.png" className={styles.small} />
        </div>
      ),
      children: (
        <div className={styles.box}>
          <p>High Quality Courses</p>
          <h3>All you Need in One Place</h3>
          <ul>
            <li>
              <CiCircleCheck />
              Best Experience for all Students
            </li>
            <li>
              <CiCircleCheck />
              Our instructors are industry leaders
            </li>
            <li>
              <CiCircleCheck />
              subject matter experts committed to your success.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 3,
      image: "/Group 3.png",
      children: (
        <div>
          <p>Don't Stop Study</p>
          <h3>Download lessons and watch them Offline</h3>
          <p>
            Never stop studying anytime, anywhere with the offline study
            feature.
          </p>
          <IoCloudOffline
            style={{
              color: "linear-gradient(315.55deg, #EF4444 0%, #FF8989 92.87%)",
            }}
          />
          <span>Offline Study Feature</span>
        </div>
      ),
    },
  ];
  const blocks = myBlocks.map((block) => {
    return (
      <CompFeatureBlock
        key={block.id}
        image={block.image}
        children={block.children}
      />
    );
  });
  return <div id="feature">{blocks}</div>;
}
export default FeatureBlock;
