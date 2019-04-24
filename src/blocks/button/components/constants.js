const { __ } = wp.i18n;

const BORDER_STYLES = [
  { label: __("None"), value: "none" },
  { label: __("Dashed"), value: "dashed" },
  { label: __("Solid"), value: "solid" },
  { label: __("Dotted"), value: "dotted" },
  { label: __("Double"), value: "double" },
  { label: __("Groove"), value: "groove" },
  { label: __("Inset"), value: "inset" },
  { label: __("Outset"), value: "outset" },
  { label: __("Ridge"), value: "ridge" }
];

const BUTTON_STYLES = [
  { label: __("Fill"), value: "fill" },
  { label: __("Outline"), value: "outline" },
  { label: __("Text"), value: "text" }
];

export { BORDER_STYLES, BUTTON_STYLES };
