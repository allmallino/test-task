import { useEffect, useRef } from "react";

import styles from "./index.module.css";

export default function InfiniteScrollContainer({
  children,
  onUpdate,
}: {
  children: React.ReactNode;
  onUpdate: () => void;
}) {
  const isUpdatingRef = useRef(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !isUpdatingRef.current) {
          isUpdatingRef.current = true;
          onUpdate();

          setTimeout(() => {
            isUpdatingRef.current = false;
          }, 0);
        }
      },
      {
        root: null,
        rootMargin: `0px`,
        threshold: 0,
      }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [onUpdate]);

  return (
    <div>
      {children}
      <div ref={sentinelRef} className={styles.addZone} />
    </div>
  );
}
