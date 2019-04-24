const blockAttributes = {
  linkedMargin: {
    type: "boolean",
    default: true
  },
  marginTop: {
    type: "number",
    default: 0
  },
  marginRight: {
    type: "number",
    default: 0
  },
  marginBottom: {
    type: "number",
    default: 0
  },
  marginLeft: {
    type: "number",
    default: 0
  },
  linkedPadding: {
    type: "boolean",
    default: true
  },
  paddingTop: {
    type: "number",
    default: 5
  },
  paddingRight: {
    type: "number",
    default: 25
  },
  paddingBottom: {
    type: "number",
    default: 5
  },
  paddingLeft: {
    type: "number",
    default: 25
  },
  borderWidth: {
    type: "number"
  },
  borderColor: {
    type: "string"
  },
  borderStyle: {
    type: "string",
    default: "none"
  },
  linkedBorderRadius: {
    type: "boolean",
    default: true
  },
  borderRadiusTopLeft: {
    type: "number",
    default: 5
  },
  borderRadiusTopRight: {
    type: "number",
    default: 5
  },
  borderRadiusBottomRight: {
    type: "number",
    default: 5
  },
  borderRadiusBottomLeft: {
    type: "number",
    default: 5
  },
  buttonHOffset: {
    type: "number"
  },
  buttonVOffset: {
    type: "number"
  },
  buttonShadowBlur: {
    type: "number"
  },
  buttonShadowSpread: {
    type: "number"
  },
  buttonShadowColor: {
    type: "string"
  },
  buttonText: {
    type: "string",
    default: "Submit"
  },
  textSize: {
    type: "number"
  },
  textColor: {
    type: "string"
  },
  textWordSpace: {
    type: "number"
  },
  textLetterSpace: {
    type: "number"
  },
  textHOffset: {
    type: "number",
    default: 0
  },
  textVOffset: {
    type: "number",
    default: 0
  },
  textShadowBlur: {
    type: "number",
    default: 0
  },
  textShadowColor: {
    type: "string"
  },
  buttonColor: {
    type: "string"
  },
  buttonURL: {
    type: "string",
    selector: ".eb-button-link",
    source: "attribute",
    attribute: "href"
  },
  buttonAlign: {
    type: "string",
    default: "center"
  },
  isHover: {
    type: "boolean",
    default: false
  },
  hoverButtonColor: {
    type: "string"
  },
  hoverTextColor: {
    type: "string"
  },
  marginUnit: {
    type: "string",
    default: "px"
  },
  paddingUnit: {
    type: "string",
    default: "px"
  },
  buttonSizeUnit: {
    type: "string",
    default: "px"
  },
  borderRadiusUnit: {
    type: "string",
    default: "px"
  }
};

export { blockAttributes };
