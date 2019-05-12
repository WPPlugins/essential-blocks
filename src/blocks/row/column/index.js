/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { InnerBlocks, getColorClassName } = wp.editor;

/**
 * External dependencies
 */
import classnames from "classnames";

/**
 * Internal dependencies
 */
import Edit from "./components/edit";
import metadata from "./block.json";

const { name } = metadata;
export { name, metadata };

export const settings = {
  title: __("Column"),
  description: __("An immediate child of a row."),
  icon: "heart",
  parent: ["essential-blocks/block-row"],
  supports: {
    inserter: false
  },
  edit: Edit,

  save({ attributes }) {
    const {
      coblocks,
      backgroundColor,
      backgroundImg,
      customBackgroundColor,
      textColor,
      customTextColor,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      marginTop,
      marginRight,
      marginBottom,
      marginLeft,
      marginUnit,
      paddingUnit,
      paddingSyncUnits,
      marginSyncUnits,
      marginSize,
      paddingSize,
      contentAlign,
      focalPoint,
      hasParallax,
      backgroundType
    } = attributes;
    const textClass = getColorClassName("color", textColor);
    const backgroundClass = getColorClassName(
      "background-color",
      backgroundColor
    );

    const classes = classnames({
      [`coblocks-column-${coblocks.id}`]:
        coblocks && typeof coblocks.id != "undefined"
    });

    const innerClasses = classnames("wp-block-coblocks-column__inner", {
      "has-text-color": textColor || customTextColor,
      [textClass]: textClass,
      "has-padding": paddingSize && paddingSize != "no",
      "has-margin": marginSize && marginSize != "no",
      [`has-${paddingSize}-padding`]: paddingSize && paddingSize != "advanced",
      [`has-${marginSize}-margin`]: marginSize && marginSize != "advanced"
    });

    const styles = {
      textAlign: contentAlign ? contentAlign : null
    };

    const innerStyles = {
      backgroundColor: backgroundClass ? undefined : customBackgroundColor,
      backgroundImage:
        backgroundImg && backgroundType == "image"
          ? `url(${backgroundImg})`
          : undefined,
      backgroundPosition:
        focalPoint && !hasParallax
          ? `${focalPoint.x * 100}% ${focalPoint.y * 100}%`
          : undefined,
      color: textClass ? undefined : customTextColor
    };

    return (
      <div className={classes} style={styles}>
        <div className={innerClasses} style={innerStyles}>
          <InnerBlocks.Content />
        </div>
      </div>
    );
  }
};
