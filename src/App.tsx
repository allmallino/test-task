import ContentTable from "./components/contentTable/table";
import AddWidgetButton from "./components/addWidgetButton";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { ContentContext } from "./context/ContentContext";
import { type Content } from "./types/contentType";
import { useState } from "react";
import InfiniteScrollContainer from "./components/infiniteScrollContainer";
import WindowTopButton from "./components/windowTopButton";

function App() {
  const [content, setContent] = useState<Record<number, Content | null>>({});

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;
    if (over && over.id !== active.id) {
      setContent((prev) => {
        return {
          ...prev,
          [over.id]: prev[active.id as number],
          [active.id]: null,
        };
      });
    }
  };

  const handleUpdate = () => {
    setContent((prev) => {
      const start = Object.keys(prev).length + 1;
      const additions = Object.fromEntries(
        Array.from({ length: 3 }, (_, i) => [i + start, null as Content | null])
      );

      return {
        ...prev,
        ...additions,
      };
    });
  };

  return (
    <ContentContext.Provider value={{ content, setContent }}>
      <DndContext onDragEnd={handleDragEnd}>
        <InfiniteScrollContainer onUpdate={handleUpdate}>
          <AddWidgetButton />
          <ContentTable />
          <WindowTopButton />
        </InfiniteScrollContainer>
      </DndContext>
    </ContentContext.Provider>
  );
}

export default App;
