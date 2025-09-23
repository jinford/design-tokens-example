import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { BuilderStore } from '@coltorapps/builder';
import { formBuilder } from '../index';

interface DndContainerProps {
  builderStore: BuilderStore<typeof formBuilder>;
  children: (props: { draggingId: string | null }) => React.ReactNode;
  dragOverlay?: (props: { draggingId: string | null }) => React.ReactNode;
}

export function DndContainer({ builderStore, children, dragOverlay }: DndContainerProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const data = builderStore.getData();
      const oldIndex = data.schema.root.indexOf(active.id);
      const newIndex = data.schema.root.indexOf(over.id);
      const newRoot = arrayMove(data.schema.root, oldIndex, newIndex);
      
      builderStore.setData({
        ...data,
        schema: {
          ...data.schema,
          root: newRoot,
        },
      });
    }

    setActiveId(null);
  };

  const data = builderStore.getData();

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={data.schema.root}
        strategy={verticalListSortingStrategy}
      >
        {children({ draggingId: activeId })}
      </SortableContext>
      <DragOverlay>
        {activeId && dragOverlay ? dragOverlay({ draggingId: activeId }) : null}
      </DragOverlay>
    </DndContext>
  );
}

interface DndItemProps {
  id: string;
  children: React.ReactNode;
}

export function DndItem({ id, children }: DndItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}