import React from "react";

const AccordionIcon = ({ icon, iconStyles }) => (
  <span className="eb-accordion-icon-wrapper" style={iconStyles.iconWrapper}>
    <span
      className={`fa fa-${icon} eb-accordion-icon`}
      style={iconStyles.iconStyle}
    />
  </span>
);
export default AccordionIcon;
