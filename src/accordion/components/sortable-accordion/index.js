import React from "react";
import SortableList from "./sortable-list";

const SortableAccordions = ({ accordions, onDeleteAccordion, onSortEnd }) => (
  <SortableList
    accordions={accordions}
    onDeleteAccordion={onDeleteAccordion}
    onSortEnd={onSortEnd}
    useDragHandle={true}
  />
);

export default SortableAccordions;
