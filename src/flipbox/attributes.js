export const ATTRIBUTES = {
  flipboxStyle: {
    type: "string",
    default: "default",
  },
  boxHeight: {
    type: "number",
    default: 300,
  },
  boxWidth: {
    type: "number",
    default: 600,
  },
  isHover: {
    type: "boolean",
    default: false,
  },
  flipType: {
    type: "string",
    source: "attribute",
    selector: ".flip-container",
    attribute: "data-flip-type",
    default: "flip-left",
  },
  selectedSide: {
    type: "string",
    default: "front",
  },
  frontIconOrImage: {
    type: "string",
    default: "none",
  },
  frontIcon: {
    type: "attribute",
    selector: "flipbox-icon-wrapper-front",
    attribute: "data-icon",
  },
  frontImageUrl: {
    type: "attribute",
    selector: "front-image-container img",
    attribute: "src",
  },
  frontImageId: {
    type: "string",
    default: null,
  },
  backIconOrImage: {
    type: "string",
    default: "none",
  },
  backIcon: {
    type: "attribute",
    selector: "flipbox-icon-wrapper-back",
    attribute: "data-icon",
  },
  backImageUrl: {
    type: "attribute",
    selector: "back-image-container img",
    attribute: "src",
  },
  backImageId: {
    type: "string",
    default: null,
  },
  frontTitle: {
    type: "string",
    selector: "front-title",
    default: "Front Title Here",
  },
  frontContent: {
    type: "string",
    selector: "front-content",
    default: "Front Content Here",
  },
  backTitle: {
    type: "string",
    selector: "back-title",
    default: "Back Title Here",
  },
  backContent: {
    type: "string",
    selector: "back-content",
    default: "Back Content Here",
  },
  frontImageSize: {
    type: "number",
    default: 100,
  },
  backImageSize: {
    type: "number",
    default: 100,
  },
  frontBackground: {
    type: "string",
    default: "#adff2f",
  },
  backBackground: {
    type: "string",
    default: "#ff7e70",
  },
  displayBorder: {
    type: "boolean",
    default: false,
  },
  borderStyle: {
    type: "string",
    default: "solid",
  },
  borderColor: {
    type: "string",
    default: "#000000",
  },
  borderWidth: {
    type: "number",
    default: 0,
  },
  borderRadius: {
    type: "number",
    default: 0,
  },
  addLink: {
    type: "boolean",
    default: false,
  },
  linkType: {
    type: "string",
    default: "box",
  },
  buttonText: {
    type: "string",
    default: "Click Here",
  },
  buttonIcon: {
    type: "string",
  },
  buttonIconPos: {
    type: "string",
    default: "before",
  },
  link: {
    type: "string",
  },
  frontTitleColor: {
    type: "string",
    default: "#000000",
  },
  backTitleColor: {
    type: "string",
    default: "#000000",
  },
  frontContentColor: {
    type: "string",
    default: "#000000",
  },
  backContentColor: {
    type: "string",
    default: "#000000",
  },
  frontImageRadius: {
    type: "number",
    default: 0,
  },

  backImageRadius: {
    type: "number",
    default: 0,
  },
  frontIconSize: {
    type: "number",
    default: 14,
  },
  frontIconSize: {
    type: "number",
    default: 32,
  },
  backIconSize: {
    type: "number",
    default: 32,
  },
  frontIconColor: {
    type: "string",
  },
  displayShadow: {
    type: "boolean",
    default: false,
  },
  boxShadowColor: {
    type: "string",
    default: "#abb8c3",
  },
  shadowVOffset: {
    type: "number",
    default: 3,
  },
  shadowHOffset: {
    type: "number",
    default: 3,
  },
  shadowBlur: {
    type: "number",
    default: 6,
  },
  shadowSpread: {
    type: "number",
    default: 2,
  },
  buttonStyle: {
    type: "string",
    defautl: "styleOne",
  },
  buttonClasses: {
    type: "string",
    default: "",
  },
  buttonBackground: {
    type: "string",
  },
  buttonColor: {
    type: "string",
  },
  buttonSize: {
    type: "number",
    default: 20,
  },
  buttonBorderSize: {
    type: "number",
    default: 0,
  },
  buttonBorderColor: {
    type: "string",
    default: "#eeeeee",
  },
  buttonBorderType: {
    type: "string",
    default: "solid",
  },
  buttonBorderRadius: {
    type: "number",
    default: 0,
  },
  buttonPaddingTop: {
    type: "number",
    default: 0,
  },
  buttonPaddingRight: {
    type: "number",
    default: 0,
  },
  buttonPaddingBottom: {
    type: "number",
    default: 0,
  },
  buttonPaddingLeft: {
    type: "number",
    default: 0,
  },
  btnShadowColor: {
    type: "string",
    default: "#abb8c3",
  },
  btnShadowVOffset: {
    type: "number",
    default: 0,
  },
  btnShadowHOffset: {
    type: "number",
    default: 0,
  },
  btnShadowBlur: {
    type: "number",
    default: 0,
  },
  btnShadowSpread: {
    type: "number",
    default: 0,
  },
  frontIconBackground: {
    type: "string",
    default: "transparent",
  },
  frontIconPadding: {
    type: "number",
    default: 48,
  },
  frontIconBorderRadius: {
    type: "number",
    default: 0,
  },
  frontIconTopMargin: {
    type: "number",
    default: 10,
  },
  frontIconBorderSize: {
    type: "number",
    default: 1,
  },
  frontIconBorderType: {
    type: "string",
    default: "solid",
  },
  frontIconBorderColor: {
    type: "string",
    default: "#000000",
  },
  displayFrontIconBorder: {
    type: "boolean",
    default: false,
  },

  backIconBackground: {
    type: "string",
    default: "transparent",
  },
  backIconPadding: {
    type: "number",
    default: 48,
  },
  backIconBorderRadius: {
    type: "number",
    default: 0,
  },
  backIconTopMargin: {
    type: "number",
    default: 10,
  },
  backIconBorderSize: {
    type: "number",
    default: 1,
  },
  backIconBorderType: {
    type: "string",
    default: "solid",
  },
  backIconBorderColor: {
    type: "string",
    default: "#000000",
  },
  displayBackIconBorder: {
    type: "boolean",
    default: false,
  },
  frontBackgroundType: {
    type: "string",
    default: "fill",
  },
  frontBackgroundGradient: {
    type: "string",
    default: "none",
  },
  backBackgroundType: {
    type: "string",
    default: "fill",
  },
  backBackgroundGradient: {
    type: "string",
    default: "none",
  },
  transitionSpeed: {
    type: "number",
    default: 6,
  },
  frontBackgroundImageID: {
    type: "number",
  },
  frontBackgroundImageURL: {
    type: "string",
  },
  frontBackgroundSize: {
    type: "string",
    default: "auto",
  },
  backBackgroundImageID: {
    type: "number",
  },
  backBackgroundImageURL: {
    type: "string",
  },
  backBackgroundSize: {
    type: "string",
    default: "auto",
  },
  frontBackgroundOpacity: {
    type: "number",
    default: 10,
  },
  backBackgroundOpacity: {
    type: "number",
    default: 10,
  },
};
