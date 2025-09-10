import styles from "./index.module.css";
import { useState } from "react";
import { ContentType, type Content } from "../../types/contentType";
import { useContent } from "../../hooks/useContent";
import { getNextId } from "../../utils";

export default function AddWidgetButton() {
  const [visible, setVisible] = useState(false);
  const { setContent } = useContent();

  const handleAddClick = (type: ContentType) => {
    setContent((prev: Record<number, Content | null>) => {
      const nextId = getNextId(prev);
      return {
        ...prev,
        [nextId]: {
          title: "Untitled widget",
          type,
        },
      };
    });
    setVisible(false);
  };

  return (
    <div className={styles.container} onMouseLeave={() => setVisible(false)}>
      <button
        className={styles.button}
        onClick={() => {
          setVisible(true);
        }}
      >
        Add Widget
      </button>
      {visible && (
        <div className={styles.dropdown}>
          {Object.values(ContentType).map((type) => (
            <button
              key={type}
              className={styles.button}
              onClick={() => handleAddClick(type)}
            >{`Add ${type}`}</button>
          ))}
        </div>
      )}
    </div>
  );
}
