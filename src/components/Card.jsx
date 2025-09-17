import styles from "../styles/card.module.css";

export const Card = ({
  data: { id, tittel, pris, ingredienser, kategori, image },
}) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={tittel} />
      <div className={styles.toprow}>
        <h3>{tittel}</h3>
        <p className={styles.price}>{pris}</p>
      </div>
      <div className={styles.pill}>
        <p className={styles.pillname}>{kategori}</p>
      </div>
      <div className={styles.divider}></div>
      <div className={styles.descriptionblock}>
        <p className={styles.label}>Ingredienser</p>
        <p>{ingredienser}</p>
      </div>
    </div>
  );
};
