import AccordionIcon from "./accordion-icon";
const { RichText } = wp.editor;

const Save = ({ attributes }) => {
  const {
    accordionType,
    displayIcon,
    transitionDuration,
    accordionStyle,
    backgroundType,
    containerBackground,
    containerGradient,
    displayBorder,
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
    displayContainerBorder,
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
    background: backgroundType === "fill" ? containerBackground : "transparent",
    backgroundImage: backgroundType === "gradient" ? containerGradient : "none",
    backgroundSize:
      backgroundType === "image" ? containerBackgroundSize : undefined,
    backgroundRepeat: containerImageURL ? containerBackgroundRepeat : undefined,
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
    margin:
      containerMarginTop === 0 &&
      containerMarginRight === 0 &&
      containerMarginBottom === 0 &&
      containerMarginLeft === 0
        ? "auto"
        : `${containerMarginTop}px ${containerMarginRight}px ${containerMarginBottom}px ${containerMarginLeft}px`,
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
    overflow: "hidden",
  };

  const iconStyles = {
    iconWrapper: {
      margin: `${iconMarginTop}px ${iconMarginRight}px ${iconMarginBottom}px ${iconMarginLeft}px`,
      background: iconBackgroundType === "fill" && iconBackgroundColor,
      backgroundImage:
        iconBackgroundType === "gradient" ? iconGradient : "none",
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
      background: titleBackgroundColor ? titleBackgroundColor : "transparent",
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
      margin: 0,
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
      transitionProperty: "height,overflow,opacity",
      maxHeight: 2000,
      opacity: 1,
    },
    content: {
      fontSize: `${contentFontSize}px`,
      color: contentColor,
      margin: 0,
    },
  };

  return (
    <div
      className="eb-accordion-container"
      style={containerStyle}
      data-accordion-type={accordionType ? accordionType : "toggle"}
      data-transition-function={
        transitionFunction ? transitionFunction : "ease"
      }
      data-transition-duration={transitionDuration}
      data-tab-icon={displayIcon ? tabIcon : ""}
      data-expanded-icon={displayIcon ? expandedIcon : ""}
      data-hover-color={addHoverColor ? hoverColor : undefined}
      data-active-color={activeColor ? activeColor : undefined}
      data-original-color={
        titleBackgroundType === "fill"
          ? titleBackgroundColor
          : undefined || titleBackgroundType === "gradient"
            ? titleBackgroundGradient
            : undefined
      }
      data-background-image-url={containerImageURL ? containerImageURL : ""}>
      {accordions.map((accordion, index) => (
        <div className="eb-accordion-wrapper " key={index}>
          <div
            className="eb-accordion-title-wrapper"
            style={titleStyles.titleWrapper}>
            {displayIcon && (
              <AccordionIcon icon={tabIcon} iconStyles={iconStyles} />
            )}
            <RichText.Content
              tagName={titleLevel}
              className="eb-accordion-title"
              style={titleStyles.title}
              value={accordion.title}
            />
          </div>
          <div
            className="eb-accordion-content-wrapper"
            style={contentStyles.contentWrapper}>
            <RichText.Content
              tagName="p"
              className="eb-accordion-content"
              style={contentStyles.content}
              value={accordion.content}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Save;
