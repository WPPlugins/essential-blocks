const blockAttributes = {
  progress: {
    type: "number"
  },
  height: {
    type: "number"
  },
  displayTitle: {
    type: "boolean",
    default: true
  },
  title: {
    type: "string"
  },
  displayPercentage: {
    type: "boolean",
    default: true
  },
  colorType: {
    type: "string",
    default: "fill"
  },
  progressBackground: {
    type: "string"
  },
  progressColor: {
    type: "string"
  },
  titleFontSize: {
    type: "number",
    default: 16
  },
  titleColor: {
    type: "string"
  },
  percentageType: {
    type: "string",
    default: "tooltip"
  },
  tooltipBackground: {
    type: "string"
  },
  percentageColor: {
    type: "string"
  },
  progressGradient: {
    type: "string",
    default: "linear-gradient(45deg,#00F260,#0575E6)"
  },
  heightUnit: {
    type: "string",
    default: "px"
  }
};

export { blockAttributes };
