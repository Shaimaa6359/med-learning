import styles from "./Trending.module.css";

function Trending() {
  const myCards = [
    {
      id: 1,

      image: "/Frame 194.png",
    },
    {
      id: 2,

      image: "/Frame 195.png",
    },
    {
      id: 3,

      image: "/Frame 196.png",
    },
    {
      id: 4,

      image: "/Frame 197.png",
    },
  ];
  return (
    <div className={styles.container} id="trending">
      <div className={styles.cardTitle}>
        <h2>Trending Courses</h2>
        <p>Learn more about what ‘App’ can offer in these articles</p>
      </div>
      <div className={styles.cardsContainer}>
        {myCards.map((card) => (
          <button key={card.id} className={styles.card}>
            <img src={card.image} alt={card.title} />
          </button>
        ))}
      </div>
    </div>
  );
}
export default Trending;
