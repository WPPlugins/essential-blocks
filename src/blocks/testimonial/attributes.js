const blockAttributes = {
	fontSize: {
		type: "number",
		default: 16
	},
	displayAvatar: {
		type: "boolean",
		default: true
	},
	avatarInline: {
		type: "boolean",
		default: false
	},
	avatarPosition: {
		type: "string",
		default: "flex-start"
	},
	avatarAlign: {
		type: "string",
		default: "center"
	},
	borderRadius: {
		type: "number",
		default: 50
	},
	imageUrl: {
		type: "string"
	},
	imageId: {
		type: "string"
	},
	avatarOrder: {
		type: "number",
		default: 0
	},
	userName: {
		selector: ".username-one",
		source: "html",
		default: "John Doe"
	},
	companyName: {
		selector: ".company-one",
		source: "html",
		default: "Company Name"
	},
	description: {
		selector: ".description-one",
		source: "html",
		default:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
	},
	textAlign: {
		type: "string",
		default: "center"
	},
	userInfoPos: {
		type: "string",
		default: "flex-start"
	},
	imagePosition: {
		type: "number",
		default: 0
	},
	userNameColor: {
		type: "string"
	},
	descriptionColor: {
		type: "string"
	},
	quoteColor: {
		type: "string"
	},
	userNameFontSize: {
		type: "number"
	},
	companyFontSize: {
		type: "number"
	},
	descriptionFontSize: {
		type: "number"
	},
	quoteSize: {
		type: "number"
	},
	userInfoAlign: {
		type: "string",
		default: "center"
	},
	backgroundColor: {
		type: "string"
	},
	backgroundImageURL: {
		type: "string"
	},
	linkedMargin: {
		type: "boolean",
		default: false
	},
	marginTop: {
		type: "number"
	},
	marginRight: {
		type: "number"
	},
	marginBottom: {
		type: "number"
	},
	marginLeft: {
		type: "number"
	},
	linkedPadding: {
		type: "boolean",
		default: false
	},
	paddingTop: {
		type: "number"
	},
	paddingRight: {
		type: "number"
	},
	paddingBottom: {
		type: "number"
	},
	paddingLeft: {
		type: "number"
	},
	shadowColor: {
		type: "string"
	},
	shadowHOffset: {
		type: "number"
	},
	shadowVOffset: {
		type: "number"
	},
	shadowSpread: {
		type: "number"
	},
	shaodowBlur: {
		type: "number"
	},
	marginUnit: {
		type: "string",
		default: "px"
	},
	paddingUnit: {
		type: "string",
		default: "px"
	},
	nameSizeUnit: {
		type: "string",
		default: "px"
	},
	companySizeUnit: {
		type: "string",
		default: "px"
	},
	descriptionSizeUnit: {
		type: "string",
		default: "px"
	},
	quoteSizeUnit: {
		type: "string",
		default: "px"
	},
	companyColor: {
		type: "string"
	},
	backgroundType: {
		type: "string",
		default: "color"
	}
};

export { blockAttributes };
