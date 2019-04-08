import React from "react";
import PropTypes from "prop-types";

export const FlipboxTitle = ({
  selectedSide,
  linkType,
  link,
  title,
  titleStyle,
}) =>
  linkType === "title" ? (
    <a href={link ? link : "#"} className="title-link">
      <h2 className={`${selectedSide}-title`} style={titleStyle}>
        {title}
      </h2>
    </a>
  ) : (
    <h2 style={titleStyle}>{title}</h2>
  );

FlipboxTitle.propTypes = {
  selectedSide: PropTypes.string,
  linkType: PropTypes.string,
  link: PropTypes.string,
  title: PropTypes.string,
  titleStyle: PropTypes.object,
};
