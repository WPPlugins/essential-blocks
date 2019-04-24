const { __ } = wp.i18n;

const ACCORDION_TYPES = [
  { label: __("Accordion"), value: "accordion" },
  { label: __("Toggle"), value: "toggle" }
];

const ACCORDION_STYLES = [
  { label: __("Material"), value: "material" },
  { label: __("Gradient"), value: "gradient" },
  { label: __("Dark"), value: "dark" },
  { label: __("Royal"), value: "royal" },
  { label: __("Custom"), value: "custom" }
];

const BACKGROUND_TYPE = [
  { label: __("Fill"), value: "fill" },
  { label: __("Gradient"), value: "gradient" },
  { label: __("Image"), value: "image" }
];

const TITLE_BACKGROUND_TYPE = [
  { label: __("Fill"), value: "fill" },
  { label: __("Gradient"), value: "gradient" }
];

const BACKGROUND_CLIP = [
  { label: __("Border Box"), value: "border-box" },
  { label: __("Padding Box"), value: "padding-box" },
  { label: __("Content Box"), value: "content-box" }
];

const BUTTON_STYLES = [
  { label: __("Material"), value: "material" },
  { label: __("Ghost"), value: "ghost" },
  { label: __("Rounded"), value: "rounded" },
  { label: __("Custom"), value: "custom" }
];

const BACKGROUND_SIZE = [
  { label: __("Auto"), value: "auto" },
  { label: __("Cover"), value: "cover" },
  { label: __("Container"), value: "container" }
];

const BACKGROUND_REPEAT = [
  { label: __("Initial"), value: "initial" },
  { label: __("No Repeat"), value: "no-repeat" },
  { label: __("Repeat"), value: "repeat" },
  { label: __("Repeat X"), value: "repeat-x" },
  { label: __("Repeat Y"), value: "repeat-y" },
  { label: __("Space"), value: "space" },
  { label: __("Round"), value: "round" }
];

const BACKGROUND_ATTACHMENT = [
  { label: __("Initial"), value: "initial" },
  { label: __("Scroll"), value: "scroll" },
  { label: __("Fixed"), value: "fixed" },
  { label: __("Local"), value: "local" }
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

const HEADERS = [
  { label: __("H1"), value: "h1" },
  { label: __("H2"), value: "h2" },
  { label: __("H3"), value: "h3" },
  { label: __("H4"), value: "h4" },
  { label: __("H5"), value: "h5" },
  { label: __("H6"), value: "h6" }
];

const ICON_POSITIONS = [
  { label: __("Left"), value: "left" },
  { label: __("Right"), value: "right" }
];

const TRANSITION_TYPES = [
  { label: __("Liner"), value: "linear" },
  { label: __("Ease"), value: "ease" },
  { label: __("Ease In"), value: "ease-in" },
  { label: __("Ease Out"), value: "ease-out" },
  { label: __("Ease In Out"), value: "ease-in-out" }
];

const TITLE_ALIGNMENT = [
  { label: __("Left"), value: "flex-start" },
  { label: __("Center"), value: "center" },
  { label: __("Right"), value: "flex-end" }
];

const CONTENT_ALIGN = [
  { label: __("Left"), value: "left" },
  { label: __("Center"), value: "center" },
  { label: __("Right"), value: "right" }
];

const COLOR_TYPES = [
  { label: __("Fill"), value: "fill" },
  { label: __("Gradient"), value: "gradient" }
];

export {
  ACCORDION_TYPES,
  ACCORDION_STYLES,
  BACKGROUND_TYPE,
  TITLE_BACKGROUND_TYPE,
  BACKGROUND_SIZE,
  BACKGROUND_CLIP,
  BACKGROUND_REPEAT,
  BACKGROUND_ATTACHMENT,
  BORDER_STYLES,
  HEADERS,
  ICON_POSITIONS,
  TRANSITION_TYPES,
  TITLE_ALIGNMENT,
  BUTTON_STYLES,
  CONTENT_ALIGN,
  COLOR_TYPES
};
