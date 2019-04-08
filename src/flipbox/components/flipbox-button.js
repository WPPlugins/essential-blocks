import React from "react";

export const FlipboxButton = ({
  link,
  classNames,
  style,
  buttonIconPos,
  buttonText,
  buttonIcon
}) => (
  <div className="flipbox-button-container">
    <a
      className={`${classNames}  flipbox-button-link`}
      href={link ? link : ""}
      style={style}
    >
      <div
        style={{
          display: "flex",
          flexDirection: buttonIconPos === "after" ? "row" : "row-reverse"
        }}
      >
        <span>{buttonText}</span>
        <span className={`fa fa-${buttonIcon} flipbox-button-icon`} />
      </div>
    </a>
  </div>
);
