import React from "react";
import { SortableContainer } from "react-sortable-hoc";
import SortableItem from "./sortable-item";

const SortableList = SortableContainer(({ accordions, onDeleteAccordion }) => {
  return (
    <ul>
      {accordions.map((accordion, index) => (
        <SortableItem
          key={`item-${index}`}
          index={index}
          accordion={accordion}
          onDeleteAccordion={onDeleteAccordion}
        />
      ))}
    </ul>
  );
});

export default SortableList;
