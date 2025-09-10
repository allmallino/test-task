import styles from "./index.module.css";
import { ContentType, type Content } from "../../../types/contentType";
import { TextBlock, LineChart, BarChart } from "../../widgets";
import { useContent } from "../../../hooks/useContent";
import { useDraggable } from "@dnd-kit/core";
import React from "react";

const contentComponents = {
  [ContentType.TEXT_BLOCK]: TextBlock,
  [ContentType.LINE_CHART]: LineChart,
  [ContentType.BAR_CHART]: BarChart,
};

interface TableItemProps extends Content {
  id: number;
}

const TableItem = React.memo(({ title, type, id }: TableItemProps) => {
  const { setContent } = useContent();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 10,
      }
    : undefined;

  const onPressDelete = () => {
    setContent((value: Record<number, Content | null>) => {
      return { ...value, [id]: null };
    });
  };

  const Component = contentComponents[type];

  return (
    <article
      className={styles.container}
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.content}>
        <Component />
      </div>
      <button
        className={styles.delete}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={onPressDelete}
      >
        X
      </button>
    </article>
  );
});

export default TableItem;
