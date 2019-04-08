import React from "react";

const IconBox = ({ selectedIcon, iconStyle }) => (
  <span style={iconStyle}>
    {selectedIcon && (
      <span
        className={`fa fa-${selectedIcon} infobox-icon`}
        data-icon={selectedIcon}
      />
    )}
  </span>
);

export default IconBox;
