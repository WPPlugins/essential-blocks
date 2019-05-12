const { __ } = wp.i18n;

const LAYOUTS = [
  { label: "1-1", value: "1-1" },
  { label: "1-2", value: "1-2" },
  { label: "2-1", value: "2-1" },
  { label: "2-2", value: "2-2" }
];

const BACKGROUND_TYPES = [
  { label: "Fill", value: "fill" },
  { label: "Gradient", value: "gradient" },
  { label: "Image", value: "image" }
];

const IMAGE_SIZES = [
  { label: __("Auto"), value: "auto" },
  { label: __("Cover"), value: "cover" },
  { label: __("Contain"), value: "contain" }
];

const BACKGROUND_REPEAT = [
  { label: "None", value: "no-repeat" },
  { label: "Repeat", value: "repeat" },
  { label: "Repeat-X", value: "repeat-x" },
  { label: "Repeat-Y", value: "repeat-y" }
];

const IMAGE_ATTACHMENT = [
  { label: "Scroll", value: "scroll" },
  { label: "Fixed", value: "fixed" },
  { label: "Parallex", value: "parallex" }
];

const BORDER_TYPES = [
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

const TEMPLATE = {
	"100": [["essential-blocks/block-column", { width: "100" }]],
	"50-50": [
		["essential-blocks/block-column", { width: "50" }],
		["essential-blocks/block-column", { width: "50" }]
	],
	"25-75": [
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "75" }]
	],
	"75-25": [
		["essential-blocks/block-column", { width: "75" }],
		["essential-blocks/block-column", { width: "25" }]
	],
	"33-33-33": [
		["essential-blocks/block-column", { width: "33.33" }],
		["essential-blocks/block-column", { width: "33.33" }],
		["essential-blocks/block-column", { width: "33.33" }]
	],
	"50-25-25": [
		["essential-blocks/block-column", { width: "50" }],
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "25" }]
	],
	"25-25-50": [
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "50" }]
	],
	"25-50-25": [
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "50" }],
		["essential-blocks/block-column", { width: "25" }]
	],
	"20-60-20": [
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "60" }],
		["essential-blocks/block-column", { width: "20" }]
	],
	"25-25-25-25": [
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "25" }],
		["essential-blocks/block-column", { width: "25" }]
	],
	"40-20-20-20": [
		["essential-blocks/block-column", { width: "40" }],
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "20" }]
	],
	"20-20-20-40": [
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "20" }],
		["essential-blocks/block-column", { width: "40" }]
	]
};

// const TEMPLATE = {
//   "100": [["coblocks/column", { width: "100" }]],
//   "50-50": [
//     ["coblocks/column", { width: "50" }],
//     ["coblocks/column", { width: "50" }]
//   ],
//   "66-33": [
//     ["coblocks/column", { width: "66" }],
//     ["coblocks/column", { width: "33" }]
//   ],
//   "33-66": [
//     ["coblocks/column", { width: "33" }],
//     ["coblocks/column", { width: "66" }]
//   ],
//   "33-33-33": [
//     ["coblocks/column", { width: "33.33" }],
//     ["coblocks/column", { width: "33.33" }],
//     ["coblocks/column", { width: "33.33" }]
//   ],
//   "50-25-25": [
//     ["coblocks/column", { width: "50" }],
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "25" }]
//   ],
//   "25-25-50": [
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "50" }]
//   ],
//   "25-50-25": [
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "50" }],
//     ["coblocks/column", { width: "25" }]
//   ],
//   "20-60-20": [
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "60" }],
//     ["coblocks/column", { width: "20" }]
//   ],
//   "15-70-15": [
//     ["coblocks/column", { width: "15" }],
//     ["coblocks/column", { width: "70" }],
//     ["coblocks/column", { width: "15" }]
//   ],
//   "25-25-25-25": [
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "25" }],
//     ["coblocks/column", { width: "25" }]
//   ],
//   "40-20-20-20": [
//     ["coblocks/column", { width: "40" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }]
//   ],
//   "20-20-20-40": [
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "40" }]
//   ],
//   "20-20-20-20-20": [
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }],
//     ["coblocks/column", { width: "20" }]
//   ],
//   "16-16-16-16-16-16": [
//     ["coblocks/column", { width: "16" }],
//     ["coblocks/column", { width: "16" }],
//     ["coblocks/column", { width: "16" }],
//     ["coblocks/column", { width: "16" }],
//     ["coblocks/column", { width: "16" }],
//     ["coblocks/column", { width: "16" }]
//   ]
// };

export {
  LAYOUTS,
  BACKGROUND_TYPES,
  IMAGE_SIZES,
  IMAGE_ATTACHMENT,
  BACKGROUND_REPEAT,
  BORDER_TYPES,
  TEMPLATE
};
