const { __ } = wp.i18n;

const FLIPBOX_SIDES = [
  { label: __("Front"), value: "front" },
  { label: __("Back"), value: "back" }
];

const FLIPBOX_TYPE = [
  { label: __("Flip Left"), value: "flip-left" },
  { label: __("Flip Right"), value: "flip-right" },
  { label: __("Flip Up"), value: "flip-up" },
  { label: __("Flip Bottom"), value: "flip-bottom" },
  { label: __("Zoom In"), value: "zoom-in" },
  { label: __("Zoom Out"), value: "zoom-out" }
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

const ICON_TYPE = [
  { label: __("None"), value: "none" },
  { label: __("Icon"), value: "icon" },
  { label: __("Image"), value: "image" }
];

const LINK_TYPE = [
  { label: __("Box"), value: "box" },
  { label: __("Title"), value: "title" },
  { label: __("Button"), value: "button" }
];

const ICON_POSITIONS = [
  { label: __("Before"), value: "before" },
  { label: __("After"), value: "after" }
];

const BUTTON_STYLES = [
  { label: __("Style 1"), value: "styleOne" },
  { label: __("Style 2"), value: "styleTwo" },
  { label: __("Style 3"), value: "styleThree" },
  { label: __("Custom"), value: "custom" }
];

const BACKGROUND_TYPE = [
  { label: __("Fill"), value: "fill" },
  { label: __("Gradient"), value: "gradient" },
  { label: __("Image"), value: "image" }
];

const BACKGROUND_SIZE = [
  { label: __("Auto"), value: "auto" },
  { label: __("Cover"), value: "cover" },
  { label: __("Contain"), value: "contain" }
];

const FLIPBOX_STYLES = [
  { label: __("Default"), value: "default" },
  { label: __("Mint"), value: "mint" },
  { label: __("Tangelo"), value: "tangelo" },
  { label: __("Royal"), value: "royal" }
];

const FONT_SIZES = [
  { name: __("Small"), size: 12, slug: "s" },
  { name: __("Medium"), size: 16, slug: "m" },
  { name: __("Large"), size: 24, slug: "l" },
  { name: __("Extra Large"), size: 36, slug: "xl" }
];

export {
  FLIPBOX_SIDES,
  FLIPBOX_TYPE,
  BORDER_STYLES,
  ICON_TYPE,
  LINK_TYPE,
  ICON_POSITIONS,
  BUTTON_STYLES,
  BACKGROUND_TYPE,
  BACKGROUND_SIZE,
  FLIPBOX_STYLES,
  FONT_SIZES
};
