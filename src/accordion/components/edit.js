import Inspector from "./inspector";
import AccordionIcon from "./accordion-icon";
import { arrayMove } from "react-sortable-hoc";
const { Component } = wp.element;
const { RichText } = wp.editor;
const { Button } = wp.components;

export default class Edit extends Component {
  addAccordion = () => {
    const { attributes, setAttributes } = this.props;
    let counter = attributes.accordions.length;
    let accordions = [
      ...attributes.accordions,
      {
        title: `Add Title ${counter}`,
        content: `Add Content ${counter}`,
      },
    ];

    setAttributes({ accordions });
  };

  onDeleteAccordion = title => {
    // Callback function for deleting accordion
    const { attributes, setAttributes } = this.props;
    let accordions = [...attributes.accordions].filter(
      accordion => accordion.title !== title,
    );

    setAttributes({ accordions });
  };

  onSortEnd = ({ oldIndex, newIndex }) => {
    // Callback function for sorting accordion
    const { attributes, setAttributes } = this.props;
    setAttributes({
      accordions: arrayMove(attributes.accordions, oldIndex, newIndex),
    });
  };

  isExpanded = title => {
    // Return true if tab is expanded
    const { accordionType, selectedTab, expandedTabs } = this.props.attributes;

    if (accordionType === "accordion") {
      return selectedTab === title;
    }

    if (accordionType === "toggle") {
      return expandedTabs.includes(title);
    }
  };

  getContainerBackground = () => {
    const {
      backgroundType,
      containerBackground,
      containerGradient,
      containerImageURL,
    } = this.props.attributes;

    switch (backgroundType) {
      case "fill":
        return containerBackground;
      case "gradient":
        return containerGradient;
      case "image":
        return `url('${containerImageURL}')`;
    }
  };

  getContainerBackgroundImage = () => {
    const {
      backgroundType,
      containerGradient,
      containerImageURL,
    } = this.props.attributes;

    return backgroundType === "gradient"
      ? containerGradient
      : backgroundType === "image" && containerImageURL
        ? `url('${containerImageURL}')`
        : "none";
  };

  setHoverColor = tabIndex => {
    const { hoverIndex, hoverColor } = this.props.attributes;

    if (hoverIndex === tabIndex && hoverColor) {
      return hoverColor;
    }
  };

  setToggleActiveColor = title => {
    const { expandedTabs, activeColor } = this.props.attributes;

    if (expandedTabs.includes(title)) {
      return activeColor;
    }
  };

  setAccordionActiveColor = title => {
    const { selectedTab, activeColor } = this.props.attributes;

    if (selectedTab === title) {
      return activeColor;
    }
  };

  getTitleBackground = (title, tabIndex) => {
    const {
      titleBackgroundType,
      accordionType,
      titleBackgroundColor,
    } = this.props.attributes;

    let activeColor;

    if (titleBackgroundType === "fill") {
      if (accordionType === "accordion") {
        activeColor = this.setAccordionActiveColor(title);
      }

      if (accordionType === "toggle") {
        activeColor = this.setToggleActiveColor(title);
      }

      let hoverColor = this.setHoverColor(tabIndex);

      // Show hover, active or default background color
      return hoverColor
        ? hoverColor
        : activeColor
          ? activeColor
          : titleBackgroundColor;
    }

    return "transparent";
  };

  getTabIcon = title => {
    // Return icon based on tab hidden/expanded state
    const { expandedIcon, tabIcon } = this.props.attributes;
    return this.isExpanded(title) ? expandedIcon : tabIcon;
  };

  setToggleType = title => {
    // If tab is already expanded, close it, otherwise open it
    const { attributes, setAttributes } = this.props;
    let expandedTabs = [...attributes.expandedTabs];

    expandedTabs = expandedTabs.includes(title)
      ? expandedTabs.filter(titleName => titleName !== title)
      : [...expandedTabs, title];

    setAttributes({ expandedTabs });
  };

  setAccordionType = title => {
    // Save expanded tab name, remove when tab is hidden
    const { attributes, setAttributes } = this.props;
    let selectedTab = attributes.selectedTab === title ? "" : title;
    setAttributes({ selectedTab });
  };

  onTitleClick = title => {
    // Expand / Hide title
    const { accordionType } = this.props.attributes;

    accordionType === "accordion" && this.setAccordionType(title);
    accordionType === "toggle" && this.setToggleType(title);
  };

  onChange = (newValue, index, key) => {
    // onChange callback function for title and content
    const { attributes, setAttributes } = this.props;
    let accordions = [...attributes.accordions];
    accordions[index][key] = newValue;

    setAttributes({ accordions });
  };

  render() {
    const { isSelected, attributes, setAttributes } = this.props;
    const {
      accordionType,
      displayIcon,
      transitionDuration,
      accordionStyle,
      backgroundType,
      containerBackground,
      containerGradient,
      displayContainerBorder,
      containerBorderSize,
      containerBorderType,
      containerBorderColor,
      containerMarginTop,
      containerMarginRight,
      containerMarginBottom,
      containerMarginLeft,
      containerPaddingTop,
      containerPaddingRight,
      containerPaddingBottom,
      containerPaddingLeft,
      accordions,
      expandedTabs,
      selectedTab,
      tabIcon,
      expandedIcon,
      displayContainerShadow,
      containerHOffset,
      containerVOffset,
      containerShadowSpread,
      containerShadowBlur,
      containerShadowColor,
      titleLevel,
      titleColor,
      titleBackgroundType,
      titleBackgroundColor,
      titleBackgroundGradient,
      displayTabBorder,
      tabBorderStyle,
      tabBorderColor,
      tabBorderRadius,
      contentColor,
      contentFontSize,
      contentMarginTop,
      contentMarginRight,
      contentMarginBottom,
      contentMarginLeft,
      contentPaddingTop,
      contentPaddingRight,
      contentPaddingBottom,
      contentPaddingLeft,
      contentBackgroundType,
      contentBackgroundColor,
      contentGradient,
      contentBorderStyle,
      contentBorderColor,
      displayContentShadow,
      contentHOffset,
      contentVOffset,
      contentShadowColor,
      contentShadowBlur,
      contentShadowSpread,
      iconColor,
      iconSize,
      iconMarginTop,
      iconMarginRight,
      iconMarginBottom,
      iconMarginLeft,
      iconPaddingTop,
      iconPaddingRight,
      iconPaddingBottom,
      iconPaddingLeft,
      iconBackgroundType,
      iconBackgroundColor,
      iconGradient,
      iconSpace,
      iconBorderRadius,
      iconPosition,
      displayIconShadow,
      iconHOffset,
      iconVOffset,
      iconShadowBlur,
      iconShadowSpread,
      iconShadowColor,
      transitionFunction,
      displayTabShadow,
      tabHOffset,
      tabVOffset,
      tabShadowBlur,
      tabShadowSpread,
      tabShadowColor,
      titleAlignment,
      tabBorderColorType,
      tabBorderGradient,
      tabBorderImageSlice,
      tabBorderWidth,
      isHover,
      hoverColor,
      addHoverColor,
      hoverIndex,
      displayContentBorder,
      activeColor,
      containerImageID,
      containerImageURL,
      containerBackgroundSize,
      containerBackgroundClip,
      containerBackgroundRepeat,
      containerBackgroundPositionX,
      containerBackgroundPositionY,
      containerBackgoundAttachment,
      tabMarginTop,
      tabMarginRight,
      tabMarginBottom,
      tabMarginLeft,
      tabPaddingTop,
      tabPaddingRight,
      tabPaddingBottom,
      tabPaddingLeft,
      contentBorderTop,
      contentBorderRight,
      contentBorderBottom,
      contentBorderLeft,
      containerBorderRadius,
    } = attributes;

    const containerStyle = {
      background: this.getContainerBackground(),
      backgroundImage: this.getContainerBackgroundImage(),
      backgroundRepeat: containerImageURL
        ? containerBackgroundRepeat
        : undefined,
      backgroundClip:
        backgroundType === "image" ? containerBackgroundClip : undefined,
      backgroundSize:
        backgroundType === "image" ? containerBackgroundSize : undefined,
      backgroundPosition: containerImageURL
        ? `${containerBackgroundPositionX}% ${containerBackgroundPositionY}%`
        : undefined,
      backgroundAttachment: containerImageURL
        ? containerBackgoundAttachment
        : undefined,
      margin: `${containerMarginTop}px ${containerMarginRight}px ${containerMarginBottom}px ${containerMarginLeft}px`,
      padding: `${containerPaddingTop}px ${containerPaddingRight}px ${containerPaddingBottom}px ${containerPaddingLeft}px`,
      border: displayContainerBorder
        ? `${containerBorderSize}px ${containerBorderType} ${containerBorderColor}`
        : "none",
      borderRadius: displayContainerBorder
        ? `${containerBorderRadius}px`
        : "unset",
      boxShadow: displayContainerShadow
        ? `${containerHOffset}px ${containerVOffset}px ${containerShadowBlur}px ${containerShadowSpread}px ${containerShadowColor}`
        : "none",
    };

    const iconStyles = {
      iconWrapper: {
        margin: `${iconMarginTop}px ${iconMarginRight}px ${iconMarginBottom}px ${iconMarginLeft}px`,
        background: iconBackgroundType === "fill" && iconBackgroundColor,
        backgroundImage: iconBackgroundType === "gradient" && iconGradient,
        borderRadius: `${iconBorderRadius}%`,
        boxShadow: displayIconShadow
          ? `${iconHOffset}px ${iconVOffset}px ${iconShadowBlur}px ${iconShadowSpread}px ${iconShadowColor}`
          : "none",
      },
      iconStyle: {
        color: iconColor,
        fontSize: iconSize,
        padding: `${iconPaddingTop}px ${iconPaddingRight}px ${iconPaddingBottom}px ${iconPaddingLeft}px `,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      },
    };

    const titleStyles = {
      titleWrapper: {
        flexDirection: iconPosition === "right" ? "row-reverse" : "row",
        justifyContent:
          iconPosition === "right" ? "space-between" : titleAlignment,
        borderWidth: displayTabBorder ? `${tabBorderWidth}px` : "unset",
        borderColor:
          displayTabBorder && tabBorderColorType === "fill" && tabBorderColor
            ? tabBorderColor
            : "transparent",
        backgroundImage:
          titleBackgroundType === "gradient" && titleBackgroundGradient
            ? titleBackgroundGradient
            : "transparent",
        borderRadius: `${tabBorderRadius}px`,
        borderStyle: displayTabBorder ? tabBorderStyle : "unset",
        borderImage:
          tabBorderColorType === "gradient" && tabBorderGradient
            ? `${tabBorderGradient} ${tabBorderImageSlice}% stretch`
            : "none",
        boxShadow: displayTabShadow
          ? `${tabHOffset}px ${tabVOffset}px ${tabShadowBlur}px ${tabShadowSpread}px ${tabShadowColor}`
          : "none",
        margin: `${tabMarginTop}px ${tabMarginRight}px ${tabMarginBottom}px ${tabMarginLeft}px`,
        padding: `${tabPaddingTop}px ${tabPaddingRight}px ${tabPaddingBottom}px ${tabPaddingLeft}px`,
      },
      title: {
        color: titleColor,
      },
    };

    const contentStyles = {
      contentWrapper: {
        margin: `${contentMarginTop}px ${contentMarginRight}px ${contentMarginBottom}px ${contentMarginLeft}px`,
        padding: `${contentPaddingTop}px ${contentPaddingRight}px ${contentPaddingBottom}px ${contentPaddingLeft}px`,
        background: contentBackgroundType === "fill" && contentBackgroundColor,
        backgroundImage:
          contentBackgroundType === "gradient" ? contentGradient : "none",
        borderStyle: displayContentBorder ? `${contentBorderStyle}` : "none",
        borderWidth: displayContentBorder
          ? `${contentBorderTop}px ${contentBorderRight}px ${contentBorderBottom}px ${contentBorderLeft}px`
          : "none",
        borderColor: displayContentBorder ? `${contentBorderColor}` : "none",
        boxShadow: displayContentShadow
          ? `${contentHOffset}px ${contentVOffset}px ${contentShadowBlur}px  ${contentShadowSpread}px ${contentShadowColor}`
          : "none",
        transitionDuration: `${transitionDuration}ms`,
        transitionProperty: "max-height,opacity,height",
        transitionTimingFunction: transitionFunction,
      },
      content: {
        fontSize: `${contentFontSize}px`,
        color: contentColor,
      },
    };

    return [
      isSelected && (
        <Inspector
          {...this.props}
          onDeleteAccordion={this.onDeleteAccordion}
          onSortEnd={this.onSortEnd}
        />
      ),
      <div className="eb-accordion-container" style={containerStyle}>
        {accordions.map((accordion, index) => (
          <div className="eb-accordion-wrapper" key={index}>
            <div
              className="eb-accordion-title-wrapper"
              style={{
                ...titleStyles.titleWrapper,
                background: this.getTitleBackground(accordion.title, index),
              }}
              onClick={() => this.onTitleClick(accordion.title)}
              onMouseEnter={() =>
                setAttributes({ isHover: true, hoverIndex: index })
              }
              onMouseLeave={() =>
                setAttributes({ isHover: false, hoverIndex: null })
              }>
              {displayIcon && (
                <AccordionIcon
                  icon={this.getTabIcon(accordion.title)}
                  iconStyles={iconStyles}
                />
              )}

              <RichText
                tagName={titleLevel}
                className="eb-accordion-title"
                style={titleStyles.title}
                placeholder="Add Title Here"
                value={accordion.title}
                onChange={nextTitle => this.onChange(nextTitle, index, "title")}
              />
            </div>

            <div
              className="eb-accordion-content-wrapper"
              style={{
                ...contentStyles.contentWrapper,
                maxHeight: this.isExpanded(accordion.title) ? 2000 : 0,
                opacity: this.isExpanded(accordion.title) ? 1 : 0,
                overflow: this.isExpanded(accordion.title)
                  ? "visible"
                  : "hidden",
              }}>
              <RichText
                tagName="p"
                className="eb-accordion-content"
                style={contentStyles.content}
                placeholder="Add Content Here"
                formattingControls={["bold", "italic", "strikethrough"]}
                value={accordion.content}
                onChange={nextContent =>
                  this.onChange(nextContent, index, "content")
                }
              />
            </div>
          </div>
        ))}
      </div>,

      <Button isLarge onClick={this.addAccordion}>
        Add
      </Button>,
    ];
  }
}
