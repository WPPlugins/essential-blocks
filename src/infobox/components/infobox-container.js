import React from "react";
import IconBox from "./iconbox";

const { RichText } = wp.editor;

const InfoboxContainer = ({
  imageOrIcon,
  imageUrl,
  selectedIcon,
  header,
  content,
  imageWrapperStyle,
  number,
  headerTag,
  headerStyle,
  contentStyle,
  numberStyle,
  iconStyle
}) => (
  <React.Fragment>
    {imageOrIcon === "image" && (
      <div
        className="infobox-image-wrapper"
        style={imageWrapperStyle}
        data-image-url={imageUrl ? imageUrl : ""}
      />
    )}

    {imageOrIcon === "icon" &&
      selectedIcon && (
        <IconBox selectedIcon={selectedIcon} iconStyle={iconStyle} />
      )}

    {imageOrIcon === "number" && (
      <div className="infobox-number" style={numberStyle}>
        {number ? number : ""}
      </div>
    )}

    <RichText.Content tagName={headerTag} value={header} style={headerStyle} />
    <RichText.Content tagName="p" value={content} style={contentStyle} />
  </React.Fragment>
);

export default InfoboxContainer;
