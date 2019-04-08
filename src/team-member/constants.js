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

const COLUMN_NUMBERS = [
  { label: __("One"), value: 1 },
  { label: __("Two"), value: 2 },
  { label: __("Three"), value: 3 }
];

export { IMAGE_SIZES, IMAGE_SHAPES, CONTACT_ALIGNS, COLUMN_NUMBERS };
