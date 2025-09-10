import styles from './index.module.css'
import { textBlockData } from "../../../consts/mockData";
import React from "react";

const TextBlock = React.memo(() => {
  return (
    <p className={styles.text}>{textBlockData}</p>
  )
});

export default TextBlock;