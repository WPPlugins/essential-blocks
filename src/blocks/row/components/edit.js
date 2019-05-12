/**
 * External Dependencies
 */
import ResizableBox from "re-resizable";
import classnames from "classnames";

/**
 * WordPress dependencies
 */
const { __, sprintf } = wp.i18n;
const { Component, Fragment } = wp.element;
const { ButtonGroup, Button, Tooltip, Placeholder } = wp.components;
const { InnerBlocks } = wp.editor;

/**
 * Internal dependencies
 */
import { TEMPLATE } from "./constants";
import Inspector from "./inspector";
import icons from "../row-icons";

const ALLOWED_BLOCKS = ["essential-blocks/column"];

class Edit extends Component {
  state = {
    layoutSection: true
  };

  numberToText = columns => {
    switch (columns) {
      case 1:
        return "one";
      case 2:
        return "two";
      case 3:
        return "three";
      case 4:
        return "four";
    }
  };

  render() {
    const { attributes, isSelected, setAttributes } = this.props;
    const {
      columns,
      layout,
      columnGutter,
      gutterUnit,
      backgroundType,
      backgroundColor,
      backgroundGradient,
      imageURL,
      imageID,
      imageSize,
      imageRepeat,
      imagePosition,
      imageAttachment,
      borderColor,
      borderWidth,
      borderType,
      marginUnit,
      marginTop,
      marginRight,
      marginBottom,
      marginLeft,
      paddingUnit,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft,
      shadowColor,
      hOffset,
      vOffset,
      blur,
      spread
    } = attributes;

    const startlayoutOptions = [
      { key: "100", col: 1, name: __("Row"), icon: icons.row },
      { key: "50-50", col: 2, name: __("Two: Equal"), icon: icons.twocol },
      {
        key: "66-33",
        col: 2,
        name: __("Two: Left Heavy 66/33"),
        icon: icons.twoleftgolden
      },
      {
        key: "33-66",
        col: 2,
        name: __("Two: Right Heavy 33/66"),
        icon: icons.tworightgolden
      },
      {
        key: "33-33-33",
        col: 3,
        name: __("Three: Equal"),
        icon: icons.threecol
      },
      {
        key: "50-25-25",
        col: 3,
        name: __("Three: Left Heavy 50/25/25"),
        icon: icons.lefthalf
      },
      {
        key: "25-25-50",
        col: 3,
        name: __("Three: Right Heavy 25/25/50"),
        icon: icons.righthalf
      },
      {
        key: "25-50-25",
        col: 3,
        name: __("Three: Center Heavy 25/50/25"),
        icon: icons.centerhalf
      },
      {
        key: "20-60-20",
        col: 3,
        name: __("Three: Wide Center 20/60/20"),
        icon: icons.widecenter
      },
      {
        key: "15-70-15",
        col: 3,
        name: __("Three: Wider Center 15/70/15"),
        icon: icons.exwidecenter
      },
      {
        key: "25-25-25-25",
        col: 4,
        name: __("Four: Equal"),
        icon: icons.fourcol
      },
      {
        key: "40-20-20-20",
        col: 4,
        name: __("Four: Left Heavy 40/20/20/20"),
        icon: icons.lfourforty
      },
      {
        key: "20-20-20-40",
        col: 4,
        name: __("Four: Right Heavy 20/20/20/40"),
        icon: icons.rfourforty
      },
      {
        key: "20-20-20-20-20",
        col: 5,
        name: __("Five: Equal"),
        icon: icons.fivecol
      },
      {
        key: "16-16-16-16-16-16",
        col: 6,
        name: __("Six: Equal"),
        icon: icons.sixcol
      }
    ];

    return [
      isSelected && layout && <Inspector {...this.props} />,
      <Fragment>
        {!layout ? (
          <Placeholder
            key="placeholder"
            label={__("Select Layout")}
            className="components-eb-visual-dropdown"
          >
            <ButtonGroup aria-label={__("Select Row Columns")}>
              {startlayoutOptions.map(({ name, key, icon, col }) => (
                <Tooltip text={name}>
                  <div className="components-eb-visual-dropdown__button-wrapper">
                    <Button
                      key={key}
                      className="eb-layout-btn"
                      isSmall
                      onClick={() => {
                        setAttributes({ columns: col, layout: key });
                      }}
                    >
                      {icon}
                    </Button>
                  </div>
                </Tooltip>
              ))}
            </ButtonGroup>
          </Placeholder>
        ) : (
          <Fragment>
            <ResizableBox
              size={{
                height: paddingTop + "px"
              }}
              minHeight="0"
              handleClasses={{
                top: "wp-block-kadence-rowlayout-handler-top",
                bottom: "wp-block-kadence-rowlayout-handler-bottom"
              }}
              enable={{
                top: true,
                right: false,
                bottom: false,
                left: false,
                topRight: false,
                bottomRight: false,
                bottomLeft: false,
                topLeft: false
              }}
              className={"kt-top-padding-resize kt-padding-resize-box"}
              onResize={(event, direction, elt, delta) => {
                document.getElementById("row-top").innerHTML =
                  parseInt(paddingTop + delta.height, 10) + "px";
              }}
              onResizeStop={(event, direction, elt, delta) => {
                setAttributes({
                  paddingTop: parseInt(paddingTop + delta.height, 10)
                });
              }}
              onResizeStart={() => console.log("STARting !!!!")}
            >
              <div className="kt-row-padding">
                <span id={`row-top`}>{paddingTop + "px"}</span>
              </div>
            </ResizableBox>

            <div className="coblocks-row--82342837492834">
              <div className="wp-block-coblocks-row__inner eb-row-inner">
                <InnerBlocks
                  template={TEMPLATE[layout]}
                  templateLock="all"
                  allowedBlocks={ALLOWED_BLOCKS}
                  templateInsertUpdatesSelection={columns === 1}
                />
              </div>
            </div>
          </Fragment>
        )}
      </Fragment>
    ];
  }
}
export default Edit;
