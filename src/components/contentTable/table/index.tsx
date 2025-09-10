import TableItem from "../item";

import styles from "./index.module.css";
import { useContent } from "../../../hooks/useContent";
import TableItemPlaceholder from "../itemPlaceholder";

export default function ContentTable() {
  const { content } = useContent();

  return (
    <div className={styles.table}>
      {Object.keys(content).map((key) => {
        const id = Number(key);
        const item = content[id];

        return item ? (
          <TableItem {...item} key={key} id={id} />
        ) : (
          <TableItemPlaceholder key={key} id={id} />
        );
      })}
    </div>
  );
}
