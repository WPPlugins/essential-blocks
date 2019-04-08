const ATTRIBUTES = {
  columns: {
    type: "number",
    default: 1,
  },
  fontSize: {
    type: "number",
    default: 16,
  },
  showAvatar: {
    type: "boolean",
    default: false,
  },
  avatarInline: {
    type: "boolean",
    default: false,
  },
  avatarPosition: {
    type: "string",
    default: "flex-start",
  },

  avatarAlign: {
    type: "string",
    default: "center",
  },
  borderRadius: {
    type: "number",
    default: 0,
  },
  imageUrl: {
    type: "string",
  },
  imageUrlTwo: {
    type: "string",
  },
  imageUrlThree: {
    type: "string",
  },
  imageId: {
    type: "string",
  },
  imageIdTwo: {
    type: "string",
  },
  imageUrlThree: {
    type: "string",
  },
  avatarOrder: {
    type: "number",
    default: 0,
  },
  userName: {
    selector: ".username-one",
    source: "html",
    default: "John",
  },
  userNameTwo: {
    selector: ".username-two",
    source: "html",
    default: "Smith",
  },
  userNameThree: {
    selector: ".username-three",
    source: "html",
    default: "Ron",
  },
  companyName: {
    selector: ".company-one",
    source: "html",
    default: "First company",
  },
  companyNameTwo: {
    selector: ".company-two",
    source: "html",
    default: "Company Name",
  },
  companyNameThree: {
    selector: ".company-three",
    source: "html",
    default: "Company Name",
  },
  description: {
    selector: ".description-one",
    source: "html",
    default: "Description",
  },
  descriptionTwo: {
    selector: ".description-two",
    source: "html",
    default: "Description",
  },
  descriptionThree: {
    selector: ".description-three",
    source: "html",
    default: "Description",
  },
  textAlign: {
    type: "string",
    default: "center",
  },
  userInfoPos: {
    type: "string",
    default: "flex-start",
  },
  imagePosition: {
    type: "number",
    default: 0,
  },
  userInfoColor: {
    type: "string",
  },
  descriptionColor: {
    type: "string",
  },
  quoteColor: {
    type: "string",
  },
  userNameFontSize: {
    type: "number",
    default: 14,
  },
  companyFontSize: {
    type: "number",
    default: 14,
  },
  descriptionFontSize: {
    type: "number",
    default: 14,
  },
  quoteSize: {
    type: "number",
    default: 24,
  },
  userInfoAlign: {
    type: "string",
    default: "center",
  },
};

export { ATTRIBUTES };
