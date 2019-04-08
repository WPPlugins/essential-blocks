import React from "react";

const TrashIcon = ({ title, onDeleteAccordion }) => (
  <span
    className="fa fa-trash eb-accordion-sortable-trash"
    onClick={() => onDeleteAccordion(title)}
  />
);

export default TrashIcon;
