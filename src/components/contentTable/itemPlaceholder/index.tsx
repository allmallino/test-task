import { useDroppable } from "@dnd-kit/core";
import styles from "./index.module.css";
import React from "react";

const TableItemPlaceholder = React.memo(({ id }: { id: number }) => {
  const { isOver, setNodeRef } = useDroppable({
    id,
  });
  return (
    <article
      className={styles.container}
      ref={setNodeRef}
      style={isOver ? { border: "1px solid red" } : {}}
    >
      <p className={styles.text}>Empty</p>
    </article>
  );
});

export default TableItemPlaceholder;
