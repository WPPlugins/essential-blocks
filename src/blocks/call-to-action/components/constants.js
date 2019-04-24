const { __ } = wp.i18n;

const CONTENT_STYLES = [
  { label: __("Basic"), value: "basic" },
  { label: __("Inline"), value: "inline" },
  { label: __("Inline with Icon"), value: "inlineWithIcon" }
];

const CONTENT_ALIGN = [
  { label: __("Left"), value: "left" },
  { label: __("Center"), value: "center" },
  { label: __("Right"), value: "right" }
];

const BACKGROUND_TYPE = [
  { label: __("Color"), value: "color" },
  { label: __("Gradient"), value: "gradient" },
  { label: __("Image"), value: "image" }
];

const HEADER_TAGS = [
  { label: __("H1"), value: "h1" },
  { label: __("H2"), value: "h2" },
  { label: __("H3"), value: "h3" },
  { label: __("H4"), value: "h4" },
  { label: __("H5"), value: "h5" },
  { label: __("H6"), value: "h6" }
];

const BUTTON_SIZES = [
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
  { label: "Large", value: "large" },
  { label: "Extra Large", value: "extra-large" }
];

export {
  CONTENT_STYLES,
  CONTENT_ALIGN,
  BACKGROUND_TYPE,
  HEADER_TAGS,
  BUTTON_SIZES
};
