import styles from "./index.module.css";

export default function WindowTopButton() { 
    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
  return (
      <button className={styles.button} onClick={handleClick}>Top</button>
  );
}