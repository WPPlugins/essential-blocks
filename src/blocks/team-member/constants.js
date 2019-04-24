const { __ } = wp.i18n;

const IMAGE_SIZES = [
  { label: __("Large"), value: "large" },
  { label: __("Medium"), value: "medium" },
  { label: __("Small"), value: "small" },
  { label: __("Thumbnail"), value: "thumbnail" },
  { label: __("Full"), value: "full" },
  { label: __("Custom"), value: "custom" }
];

const IMAGE_SHAPES = [
  { label: __("Square"), value: 0 },
  { label: __("Circular"), value: 50 }
];

const CONTACT_ALIGNS = [
  { label: __("Left"), value: "left" },
  { label: __("Right"), value: "right" },
  { label: __("Center"), value: "center" },
  { label: __("Justify"), value: "justify" }
];

const ICON_ALIGN = [
  { label: __("Left"), value: "flex-start" },
  { label: __("Center"), value: "center" },
  { label: __("Right"), value: "flex-end" }
];

const BORDER_STYLES = [
  { label: __("Dashed"), value: "dashed" },
  { label: __("Solid"), value: "solid" },
  { label: __("Dotted"), value: "dotted" },
  { label: __("Double"), value: "double" },
  { label: __("Groove"), value: "groove" },
  { label: __("Inset"), value: "inset" },
  { label: __("Outset"), value: "outset" },
  { label: __("Ridge"), value: "ridge" }
];

export { IMAGE_SIZES, IMAGE_SHAPES, CONTACT_ALIGNS, ICON_ALIGN, BORDER_STYLES };
