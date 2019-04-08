import React from "react";

export const FlipboxImage = ({ selectedSide, url, style }) => (
  <div className={`${selectedSide}-image-container`}>
    <img src={url} style={style} />
  </div>
);
