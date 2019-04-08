export const ATTRIBUTES = {
  accordionType: {
    type: "string",
    source: "attribute",
    selector: ".eb-accordion-container",
    attribute: "data-accordion-type",
    default: "toggle",
  },
  accordions: {
    type: "array",
    selector: ".eb-accordion-wrapper",
    source: "query",
    default: [{ title: "Add Title", content: "Add Content" }],
    query: {
      title: {
        type: "array",
        selector: ".eb-accordion-title",
        source: "children",
      },
      content: {
        type: "array",
        selector: ".eb-accordion-content",
        source: "children",
      },
    },
  },
  selectedTab: {
    type: "string",
    default: "",
  },
  expandedTabs: {
    type: "array",
    default: [],
  },
  displayIcon: {
    type: "boolean",
    default: true,
  },
  tabIcon: {
    type: "string",
    default: "plus",
  },
  expandedIcon: {
    type: "string",
    default: "minus",
  },
  transitionDuration: {
    type: "number",
    default: 500,
  },
  accordionStyle: {
    type: "string",
    default: "custom",
  },
  backgroundType: {
    type: "string",
    default: "fill",
  },
  containerBackground: {
    type: "string",
  },
  displayContainerBorder: {
    type: "boolean",
    default: false,
  },
  containerBorderType: {
    type: "string",
    default: "solid",
  },
  containerBorderSize: {
    type: "number",
    default: 1,
  },
  containerBorderColor: {
    type: "string",
  },
  containerGradient: {
    type: "string",
  },
  containerMarginTop: {
    type: "number",
    default: 0,
  },
  containerMarginRight: {
    type: "number",
    default: 0,
  },
  containerMarginBottom: {
    type: "number",
    default: 0,
  },
  containerMarginLeft: {
    type: "number",
    default: 0,
  },
  containerPaddingTop: {
    type: "number",
    default: 0,
  },
  containerPaddingRight: {
    type: "number",
    default: 0,
  },
  containerPaddingBottom: {
    type: "number",
    default: 0,
  },
  containerPaddingLeft: {
    type: "number",
    default: 0,
  },
  displayContainerShadow: {
    type: "boolean",
    default: false,
  },
  containerHOffset: {
    type: "number",
    default: 0,
  },
  containerVOffset: {
    type: "number",
    default: 0,
  },
  containerShadowBlur: {
    type: "number",
    default: 0,
  },
  containerShadowSpread: {
    type: "number",
    default: 0,
  },
  containerShadowColor: {
    type: "string",
  },
  titleLevel: {
    type: "string",
    default: "h2",
  },
  titleColor: {
    type: "string",
  },
  titleBackgroundType: {
    type: "string",
    default: "fill",
  },
  titleBackgroundColor: {
    type: "string",
  },
  titleBackgroundGradient: {
    type: "string",
  },
  displayTabBorder: {
    type: "boolean",
    default: false,
  },
  tabBorderStyle: {
    type: "string",
    default: "solid",
  },
  tabBorderColor: {
    type: "string",
    default: "transparent",
  },
  tabBorderRadius: {
    type: "number",
    default: 0,
  },
  contentColor: {
    type: "string",
  },
  contentFontSize: {
    type: "number",
    default: 14,
  },
  contentMarginTop: {
    type: "number",
    default: 0,
  },
  contentMarginRight: {
    type: "number",
    default: 0,
  },
  contentMarginBottom: {
    type: "number",
    default: 0,
  },
  contentMarginLeft: {
    type: "number",
    default: 0,
  },
  contentPaddingTop: {
    type: "number",
    default: 0,
  },
  contentPaddingRight: {
    type: "number",
    default: 0,
  },
  contentPaddingBottom: {
    type: "number",
    default: 0,
  },
  contentPaddingLeft: {
    type: "number",
    default: 0,
  },
  contentBackgroundType: {
    type: "string",
    default: "fill",
  },
  contentBackgroundColor: {
    type: "string",
  },
  contentGradient: {
    type: "string",
  },
  displayContentBorder: {
    type: "boolean",
    default: false,
  },
  contentBorderTop: {
    type: "number",
    default: 0,
  },
  contentBorderRight: {
    type: "number",
    default: 0,
  },
  contentBorderBottom: {
    type: "number",
    default: 0,
  },
  contentBorderLeft: {
    type: "number",
    default: 0,
  },
  contentBorderStyle: {
    type: "string",
    default: "solid",
  },
  contentBorderColor: {
    type: "string",
    default: "#cecece",
  },
  displayContentShadow: {
    type: "boolean",
    default: false,
  },
  contentHOffset: {
    type: "number",
    default: 0,
  },
  contentVOffset: {
    type: "number",
    default: 0,
  },
  contentShadowBlur: {
    type: "number",
    default: 0,
  },
  contentShadowSpread: {
    type: "number",
    default: 0,
  },
  contentShadowColor: {
    type: "string",
  },
  iconColor: {
    type: "string",
  },
  iconSize: {
    type: "number",
    default: 24,
  },
  iconPaddingTop: {
    type: "number",
    default: 0,
  },
  iconPaddingRight: {
    type: "number",
    default: 0,
  },
  iconPaddingBottom: {
    type: "number",
    default: 0,
  },
  iconPaddingLeft: {
    type: "number",
    default: 0,
  },
  iconMarginTop: {
    type: "number",
    default: 0,
  },
  iconMarginRight: {
    type: "number",
    default: 0,
  },
  iconMarginBottom: {
    type: "number",
    default: 0,
  },
  iconMarginLeft: {
    type: "number",
    default: 0,
  },
  iconBackgroundType: {
    type: "string",
    default: "fill",
  },
  iconBackgroundColor: {
    type: "string",
  },
  iconGradient: {
    type: "string",
  },
  iconSpace: {
    type: "number",
    default: 0,
  },
  iconBorderRadius: {
    type: "number",
    default: 0,
  },
  iconPositon: {
    type: "string",
    default: "left",
  },
  displayIconShadow: {
    type: "boolean",
    default: false,
  },
  iconHOffset: {
    type: "number",
    default: 0,
  },
  iconVOffset: {
    type: "number",
    default: 0,
  },
  iconShadowBlur: {
    type: "number",
    default: 0,
  },
  iconShadowSpread: {
    type: "number",
    default: 0,
  },
  iconShadowColor: {
    type: "string",
  },
  iconPosition: {
    type: "string",
    default: "left",
  },
  transitionFunction: {
    type: "string",
    source: "attribute",
    selector: ".eb-accordion-container",
    attribute: "data-transition-function",
  },
  displayContainerBorder: {
    type: "boolean",
    default: false,
  },
  displayTabShadow: {
    type: "boolean",
    default: false,
  },
  tabHOffset: {
    type: "number",
    default: 0,
  },
  tabVOffset: {
    type: "number",
    default: 0,
  },
  tabShadowBlur: {
    type: "number",
    default: 0,
  },
  tabShadowSpread: {
    type: "number",
    default: 0,
  },
  tabShadowColor: {
    type: "string",
  },
  titleAlignment: {
    type: "string",
  },
  tabBorderColorType: {
    type: "string",
  },
  tabBorderGradient: {
    type: "string",
  },
  tabBorderImageSlice: {
    type: "number",
    default: 0,
  },
  tabBorderWidth: {
    type: "number",
    default: 0,
  },
  addHoverColor: {
    type: "boolean",
    default: false,
  },
  isHover: {
    type: "boolean",
    default: false,
  },
  hoverColor: {
    type: "string",
  },
  hoverIndex: {
    type: "number",
  },
  addActiveColor: {
    type: "boolean",
    default: false,
  },
  activeColor: {
    type: "string",
  },
  containerImageID: {
    type: "string",
  },
  containerImageURL: {
    type: "string",
  },
  containerBackgroundSize: {
    type: "string",
    default: "auto",
  },
  containerBackgroundClip: {
    type: "string",
    default: "border-box",
  },
  containerBackgroundRepeat: {
    type: "string",
    default: "initial",
  },
  containerBackgroundPositionX: {
    type: "number",
    default: 0,
  },
  containerBackgroundPositionY: {
    type: "number",
    default: 0,
  },
  containerBackgoundAttachment: {
    type: "string",
    default: "initial",
  },
  tabMarginTop: {
    type: "number",
    default: 0,
  },
  tabMarginRight: {
    type: "number",
    default: 0,
  },
  tabMarginBottom: {
    type: "number",
    default: 0,
  },
  tabMarginLeft: {
    type: "number",
    default: 0,
  },
  tabPaddingTop: {
    type: "number",
    default: 0,
  },
  tabPaddingRight: {
    type: "number",
    default: 0,
  },
  tabPaddingBottom: {
    type: "number",
    default: 0,
  },
  tabPaddingLeft: {
    type: "number",
    default: 0,
  },
  containerBorderRadius: {
    type: "number",
    default: 0,
  },
  linkedContainerMargin: {
    type: "boolean",
    default: false,
  },
  linkedContainerPadding: {
    type: "boolean",
    default: false,
  },
  linkedTabMargin: {
    type: "boolean",
    default: false,
  },
  linkedContentMargin: {
    type: "boolean",
    default: false,
  },
  linkedContentPadding: {
    type: "boolean",
    default: false,
  },
  linkedContentBorder: {
    type: "boolean",
    default: false,
  },
  linkedIconMargin: {
    type: "boolean",
    default: false,
  },
  linkedIconPadding: {
    type: "boolean",
    default: false,
  },
};
