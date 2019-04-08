import React from "react";
import { SortableElement } from "react-sortable-hoc";
import DragHandle from "./drag-handle";
import TrashIcon from "./trash-icon";

const SortableItem = SortableElement(({ accordion, onDeleteAccordion }) => {
  return (
    <li className="drag-helper">
      <span className="eb-accordion-sortable-item">
        <DragHandle />
        <span className="eb-accordion-sortable-title"> {accordion.title}</span>
        <TrashIcon
          title={accordion.title}
          onDeleteAccordion={onDeleteAccordion}
        />
      </span>
    </li>
  );
});

export default SortableItem;
