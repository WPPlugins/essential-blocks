const { __ } = wp.i18n;

const COLUMN_NUMBERS = [
	{ label: __("One"), value: 1 },
	{ label: __("Two"), value: 2 },
	{ label: __("Three"), value: 3 }
];

const DESC_POSITIONS = [
	{ label: __("Top"), value: 1 },
	{ label: __("Bottom"), value: 0 }
];

const TEXT_ALIGN = [
	{ label: "Left", value: "left" },
	{ label: "Center", value: "center" },
	{ label: "Right", value: "right" }
];

const ALIGN_ITEMS = [
	{ label: __("Start"), value: "flex-start" },
	{ label: __("Center"), value: "center" },
	{ label: __("End"), value: "flex-end" }
];

const IMG_POSITIONS = [
	{ label: __("Before"), value: 0 },
	{ label: __("After"), value: 1 }
];

const BG_TYPES = [
	{ label: "Color", value: "color" },
	{ label: "Image", value: "image" }
];

export {
	COLUMN_NUMBERS,
	DESC_POSITIONS,
	TEXT_ALIGN,
	ALIGN_ITEMS,
	IMG_POSITIONS,
	BG_TYPES
};
