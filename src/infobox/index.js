/**
 * Internal dependencies
 */
import { InfoboxIcon } from "../util/icons";
import iconList from "../assets/js/fa-icon-list.js";
import SelectWithIcon from "../util/select-with-icon/select-with-icon.js";
import IconBox from "./components/iconbox.js";
import {
  INFOBOX_TYPES,
  POSITIONS,
  HEADER_TAGS,
  TEXT_TRANSFORM,
} from "./components/constants.js";
import InfoboxContainer from "./components/infobox-container.js";

/**
 * Import styles
 */
import "./style.scss";

/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;
const {
  InspectorControls,
  RichText,
  MediaUpload,
  PanelColorSettings,
} = wp.editor;
const {
  PanelBody,
  SelectControl,
  ToggleControl,
  TextControl,
  Button,
  RangeControl,
  BaseControl,
  ButtonGroup,
} = wp.components;

export const edit = ({ attributes, setAttributes, isSelected }) => {
  const {
    imageOrIcon,
    iconPosition,
    selectedIcon,
    isClickable,
    clickableLink,
    header,
    content,
    imageUrl,
    imageId,
    flexDirection,
    order,
    showButton,
    buttonText,
    imageHeight,
    imageWidth,
    number,
    headerTag,
    contentFontSize,
    contentColor,
    headerColor,
    headerTextTransform,
    boxBackground,
    numberColor,
    numberSize,
    iconSize,
    iconColor,
  } = attributes;

  const boxWrapperStyle = {
    flexDirection: flexDirection,
    backgroundColor: boxBackground,
  };

  const imageWrapperStyle = {
    backgroundImage: `url(${imageUrl})`,
    height: `${imageHeight}px`,
    width: `${imageWidth}px`,
    backgroundSize: "cover",
    order: order,
  };

  const iconStyle = {
    order: order,
    color: iconColor,
    fontSize: iconSize,
  };

  const numberStyle = {
    order: order,
    color: numberColor,
    fontSize: numberSize,
  };

  const headerStyle = {
    textTransform: headerTextTransform,
    color: headerColor,
  };

  const contentStyle = {
    fontSize: contentFontSize,
    color: contentColor,
  };

  // Change flex order based on icon position
  if (iconPosition === "top") {
    setAttributes({ order: 0, flexDirection: "column" });
  } else if (iconPosition === "bottom") {
    setAttributes({ order: 1, flexDirection: "column" });
  } else if (iconPosition === "left") {
    setAttributes({ order: 0, flexDirection: "row" });
  } else if (iconPosition === "right") {
    setAttributes({ order: 1, flexDirection: "row" });
  }

  return [
    // Inspector Control
    isSelected && (
      <InspectorControls key="controls">
        <PanelBody title={__("Infobox Image")}>
          <BaseControl id="eb-infobox-image-icon" label={__("Image or Icon")}>
            <ButtonGroup id="eb-infobox-image-icon">
              {INFOBOX_TYPES.map(value => (
                <Button
                  isLarge
                  isDefault={imageOrIcon !== value}
                  isPrimary={imageOrIcon === value}
                  onClick={() => setAttributes({ imageOrIcon: value })}>
                  {value}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <BaseControl
            id="eb-infobox-position"
            label={__(`${imageOrIcon}  Position`)}>
            <ButtonGroup id="eb-infobox-position">
              {POSITIONS.map(value => (
                <Button
                  isLarge
                  isDefault={iconPosition !== value}
                  isPrimary={iconPosition === value}
                  onClick={() => setAttributes({ iconPosition: value })}>
                  {value}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {imageOrIcon === "icon" && (
            <BaseControl label={__("Select Icon")}>
              <SelectWithIcon
                iconList={iconList}
                selectedIcon={selectedIcon}
                onSelectIcon={newIcon =>
                  setAttributes({ selectedIcon: newIcon })
                }
              />
            </BaseControl>
          )}

          {imageOrIcon === "image" &&
            imageId && (
              <React.Fragment>
                <RangeControl
                  label={__("Image Height")}
                  value={imageHeight}
                  onChange={newSize => setAttributes({ imageHeight: newSize })}
                  min={0}
                  max={400}
                />

                <RangeControl
                  label={__("Image Width")}
                  value={imageWidth}
                  onChange={newSize => setAttributes({ imageWidth: newSize })}
                  min={0}
                  max={400}
                />
              </React.Fragment>
            )}

          {imageOrIcon === "number" && (
            <BaseControl label={__("Number")} id="eb-infobox-number-id">
              <input
                type="number"
                value={number}
                id="eb-infobox-number-id"
                onChange={event =>
                  setAttributes({ number: parseInt(event.target.value, 10) })
                }
                min={0}
              />
            </BaseControl>
          )}

          {!isClickable && (
            <ToggleControl
              label={__("Show Button")}
              checked={showButton}
              onChange={() => setAttributes({ showButton: !showButton })}
            />
          )}

          {!showButton && (
            <ToggleControl
              label={__("Infobox Clickable")}
              checked={isClickable}
              onChange={() => setAttributes({ isClickable: !isClickable })}
            />
          )}

          {showButton && (
            <React.Fragment>
              <TextControl
                label={__("Button Text")}
                value={buttonText}
                onChange={newText => setAttributes({ buttonText: newText })}
              />

              <TextControl
                label={__("Link URL")}
                placeholder="https://your-link.com"
                value={clickableLink}
                onChange={link => setAttributes({ clickableLink: link })}
              />
            </React.Fragment>
          )}

          {isClickable && (
            <TextControl
              label={__("Infobox Link")}
              placeholder="https://your-link.com"
              value={clickableLink}
              onChange={link => setAttributes({ clickableLink: link })}
            />
          )}
        </PanelBody>

        <PanelBody title={__("Typography")} initialOpen={false}>
          <BaseControl label={__("Heading")}>
            <ButtonGroup className="infobox-button-group">
              {HEADER_TAGS.map(header => (
                <Button
                  isDefault={headerTag !== header}
                  isPrimary={headerTag === header}
                  onClick={() => setAttributes({ headerTag: header })}>
                  {header.toUpperCase()}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <SelectControl
            label={__("Heading Text Transform")}
            value={headerTextTransform}
            options={TEXT_TRANSFORM}
            onChange={newValue =>
              setAttributes({ headerTextTransform: newValue })
            }
          />

          <RangeControl
            label={__("Content Font Size")}
            value={contentFontSize}
            onChange={newSize => setAttributes({ contentFontSize: newSize })}
            min={8}
            max={64}
          />

          {imageOrIcon === "icon" &&
            selectedIcon && (
              <RangeControl
                label={__("Icon Size")}
                value={iconSize}
                onChange={newSize => setAttributes({ iconSize: newSize })}
                min={8}
                max={64}
              />
            )}

          {imageOrIcon === "number" && (
            <RangeControl
              label={__("Number Size")}
              value={numberSize}
              onChange={newSize => setAttributes({ numberSize: newSize })}
              min={8}
              max={64}
            />
          )}
        </PanelBody>

        <PanelBody title={__("Colors")} initialOpen={false}>
          <PanelColorSettings
            title={__("Box Background Color")}
            colorSettings={[
              {
                value: boxBackground,
                onChange: newColor =>
                  setAttributes({ boxBackground: newColor }),
                label: __("Box Background Color"),
              },
            ]}
          />

          <PanelColorSettings
            title={__("Header Color")}
            colorSettings={[
              {
                value: headerColor,
                onChange: newColor => setAttributes({ headerColor: newColor }),
                label: __("Header Color"),
              },
            ]}
          />

          <PanelColorSettings
            title={__("Content Color")}
            colorSettings={[
              {
                value: contentColor,
                onChange: newColor => setAttributes({ contentColor: newColor }),
                label: __("Content Color"),
              },
            ]}
          />

          {imageOrIcon === "icon" && (
            <PanelColorSettings
              title={__("Icon Color")}
              colorSettings={[
                {
                  value: iconColor,
                  onChange: newColor => setAttributes({ iconColor: newColor }),
                  label: __("Icon Color"),
                },
              ]}
            />
          )}

          {imageOrIcon === "number" && (
            <PanelColorSettings
              title={__("Number Color")}
              colorSettings={[
                {
                  value: numberColor,
                  onChange: newColor =>
                    setAttributes({ numberColor: newColor }),
                  label: __("Number Color"),
                },
              ]}
            />
          )}
        </PanelBody>
      </InspectorControls>
    ),

    // Edit view
    <React.Fragment>
      <div className="infobox-container" style={boxWrapperStyle}>
        {imageOrIcon === "icon" && (
          <IconBox selectedIcon={selectedIcon} iconStyle={iconStyle} />
        )}

        {imageOrIcon === "image" && (
          <div style={imageWrapperStyle}>
            <MediaUpload
              onSelect={media =>
                setAttributes({ imageUrl: media.url, imageId: media.id })
              }
              type="image"
              value={imageId}
              render={({ open }) =>
                !imageUrl && (
                  <Button isLarge isDefault onClick={open}>
                    Upload Image
                  </Button>
                )
              }
            />
          </div>
        )}

        {imageOrIcon === "number" && (
          <div style={numberStyle}>{isNaN(number) ? "0" : number}</div>
        )}

        <RichText
          tagName={headerTag}
          style={headerStyle}
          keepPlaceholderOnFocus
          className="infobox-header"
          value={header}
          placeholder={__("Add Title")}
          onChange={newHeader => setAttributes({ header: newHeader })}
          formattingControls={["italic", "strikethrough", "link"]}
        />

        <span style={contentStyle}>
          <RichText
            className="infobox-content"
            keepPlaceholderOnFocus
            value={content}
            placeholder={__("Add Body")}
            onChange={newContent => setAttributes({ content: newContent })}
          />
        </span>
      </div>

      {showButton && (
        <div className="infobox-button">
          <a href={clickableLink}>{buttonText}</a>
        </div>
      )}
    </React.Fragment>,
  ];
};

export const save = ({ attributes }) => {
  const {
    imageOrIcon,
    selectedIcon,
    imageUrl,
    header,
    content,
    flexDirection,
    order,
    showButton,
    buttonText,
    clickableLink,
    imageHeight,
    imageWidth,
    number,
    isClickable,
    headerTag,
    contentFontSize,
    contentColor,
    headerColor,
    headerTextTransform,
    boxBackground,
    numberColor,
    numberSize,
    iconSize,
    iconColor,
  } = attributes;

  const boxWrapperStyle = {
    flexDirection: flexDirection,
    cursor: isClickable ? "pointer" : "default",
    backgroundColor: boxBackground,
  };

  const imageWrapperStyle = {
    backgroundImage: `url(${imageUrl})`,
    height: `${imageHeight}px`,
    width: `${imageWidth}px`,
    backgroundSize: "cover",
    order: order,
  };

  const iconStyle = {
    order: order,
    color: iconColor,
    fontSize: iconSize,
  };

  const numberStyle = {
    order: order,
    color: numberColor,
    fontSize: numberSize,
  };

  const headerStyle = {
    textTransform: headerTextTransform,
    color: headerColor,
  };

  const contentStyle = {
    fontSize: contentFontSize,
    color: contentColor,
  };

  return (
    <div>
      {isClickable && clickableLink ? (
        <a href={clickableLink}>
          <div className="infobox-container" style={boxWrapperStyle}>
            <InfoboxContainer
              imageOrIcon={imageOrIcon}
              imageUrl={imageUrl}
              imageWrapperStyle={imageWrapperStyle}
              selectedIcon={selectedIcon}
              iconStyle={iconStyle}
              header={header}
              headerTag={headerTag}
              headerStyle={headerStyle}
              content={content}
              contentStyle={contentStyle}
              number={number}
              numberStyle={numberStyle}
            />
          </div>
        </a>
      ) : (
        <React.Fragment>
          <div className="infobox-container" style={boxWrapperStyle}>
            <InfoboxContainer
              imageOrIcon={imageOrIcon}
              imageUrl={imageUrl}
              imageWrapperStyle={imageWrapperStyle}
              selectedIcon={selectedIcon}
              iconStyle={iconStyle}
              header={header}
              headerTag={headerTag}
              headerStyle={headerStyle}
              content={content}
              contentStyle={contentStyle}
              number={number}
              numberStyle={numberStyle}
            />
          </div>

          {showButton && (
            <div className="infobox-button">
              <a href={clickableLink}>{buttonText}</a>
            </div>
          )}
        </React.Fragment>
      )}
    </div>
  );
};

registerBlockType("essential-blocks/block-infobox", {
  title: __("Infobox"),
  icon: InfoboxIcon,
  category: "essential-blocks",
  attributes: {
    imageOrIcon: {
      type: "string",
      default: "icon",
    },
    iconPosition: {
      type: "string",
      default: "top",
    },
    selectedIcon: {
      source: "attribute",
      selector: ".infobox-icon",
      attribute: "data-icon",
    },
    isClickable: {
      type: "boolean",
      default: false,
    },
    clickableLink: {
      type: "string",
    },
    header: {
      type: "text",
      selector: ".infobox-header",
    },
    content: {
      type: "text",
      selector: ".infobox-content",
    },
    imageUrl: {
      source: "attribute",
      selector: ".infobox-image-wrapper",
      attribute: "data-image-url",
    },
    imageId: {
      type: "string",
    },
    flexDirection: {
      type: "string",
      default: "column",
    },
    order: {
      type: "number",
      default: 0,
    },
    showButton: {
      type: "boolean",
      default: false,
    },
    buttonText: {
      type: "string",
      default: "Click Me",
    },
    imageHeight: {
      type: "number",
      default: 200,
    },
    imageWidth: {
      type: "number",
      default: 200,
    },
    number: {
      type: "string",
      selector: ".infobox-number",
      default: "0",
    },
    headerTag: {
      type: "string",
      default: "h1",
    },
    contentFontSize: {
      type: "number",
      default: 16,
    },
    contentColor: {
      type: "string",
    },
    headerColor: {
      type: "string",
    },
    headerTextTransform: {
      type: "string",
      default: "none",
    },
    boxBackground: {
      type: "string",
    },
    numberColor: {
      type: "string",
    },
    numberSize: {
      type: "number",
      default: 16,
    },
    iconSize: {
      type: "number",
      default: 16,
    },
    iconColor: {
      type: "string",
    },
  },

  edit: edit,
  save: save,
});
