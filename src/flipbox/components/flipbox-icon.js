import React from "react";

export const FlipboxIcon = ({ selectedSide, icon, style }) => (
  <div
    className={`flipbox-icon-wrapper-${selectedSide}`}
    style={style}
    data-icon={icon}
  >
    <span className={`fa fa-${icon} flipbox-icon`} />
  </div>
);
