import {
  ACCORDION_TYPES,
  ACCORDION_STYLES,
  BACKGROUND_TYPE,
  TITLE_BACKGROUND_TYPE,
  BACKGROUND_SIZE,
  BACKGROUND_CLIP,
  BACKGROUND_REPEAT,
  BACKGROUND_ATTACHMENT,
  BORDER_STYLES,
  HEADERS,
  ICON_POSITIONS,
  TRANSITION_TYPES,
  TITLE_ALIGNMENT,
} from "./constants";
import { StaticIcon } from "../../util/static-icon";
import SelectWithIcon from "../../util/select-with-icon/select-with-icon";
import iconList from "../../assets/js/fa-icon-list";
import SortableAccordions from "../components/sortable-accordion";
import GradientColorControl from "../../util/gradient-color-controller";
import ImageAvatar from "../../util/image-avatar/ImageAvater";
import { material, dark, gradient, royal, custom } from "./demo-styles";
const { __ } = wp.i18n;
const {
  InspectorControls,
  PanelColorSettings,
  ContrastChecker,
  MediaUpload,
} = wp.editor;
const {
  PanelBody,
  BaseControl,
  ButtonGroup,
  Button,
  ToggleControl,
  TextControl,
  SelectControl,
  RangeControl,
} = wp.components;

const Inspector = props => {
  const { attributes, setAttributes, onDeleteAccordion, onSortEnd } = props;
  const {
    accordionType,
    displayIcon,
    transitionDuration,
    accordionStyle,
    backgroundType,
    displayContainerBorder,
    containerBorderSize,
    containerBorderType,
    containerBorderColor,
    containerGradient,
    containerMarginTop,
    containerMarginRight,
    containerMarginBottom,
    containerMarginLeft,
    containerPaddingTop,
    containerPaddingRight,
    containerPaddingBottom,
    containerPaddingLeft,
    accordions,
    tabIcon,
    expandedIcon,
    containerBackground,
    displayContainerShadow,
    containerHOffset,
    containerVOffset,
    containerShadowBlur,
    containerShadowSpread,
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
    displayContentBorder,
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
    addHoverColor,
    hoverColor,
    activeColor,
    addActiveColor,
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
    linkedContainerMargin,
    linkedContainerPadding,
    linkedTabMargin,
    linkedTabPadding,
    linkedContentMargin,
    linkedContentPadding,
    linkedContentBorder,
    linkedIconMargin,
    linkedIconPadding,
  } = attributes;

  const onStyleChange = newStyle => {
    switch (newStyle) {
      case "royal":
        setAttributes({ ...attributes, ...royal });
        break;
      case "material":
        setAttributes({ ...attributes, ...material });
        break;
      case "gradient":
        setAttributes({ ...attributes, ...gradient });
        break;
      case "dark":
        setAttributes({ ...attributes, ...dark });
        break;
      case "custom":
        setAttributes({ ...attributes, ...custom });
        break;
      default:
        break;
    }
  };

  const changeAllPadding = newValue => {
    setAttributes({
      containerPaddingTop: newValue,
      containerPaddingRight: newValue,
      containerPaddingBottom: newValue,
      containerPaddingLeft: newValue,
    });
  };

  const changeAllMargin = newValue => {
    setAttributes({
      containerMarginTop: newValue,
      containerMarginRight: newValue,
      containerMarginBottom: newValue,
      containerMarginLeft: newValue,
    });
  };

  const changeAllTabMargin = newValue => {
    setAttributes({
      tabMarginTop: newValue,
      tabMarginRight: newValue,
      tabMarginBottom: newValue,
      tabMarginLeft: newValue,
    });
  };

  const changeAllTabPadding = newValue => {
    setAttributes({
      tabPaddingTop: newValue,
      tabPaddingRight: newValue,
      tabPaddingBottom: newValue,
      tabPaddingLeft: newValue,
    });
  };

  const changeAllContentMargin = newValue => {
    setAttributes({
      contentMarginTop: newValue,
      contentMarginRight: newValue,
      contentMarginBottom: newValue,
      contentMarginLeft: newValue,
    });
  };

  const changeAllContentPadding = newValue => {
    setAttributes({
      contentPaddingTop: newValue,
      contentPaddingRight: newValue,
      contentPaddingBottom: newValue,
      contentPaddingLeft: newValue,
    });
  };

  const changeAllContentBorder = newValue => {
    setAttributes({
      contentBorderTop: newValue,
      contentBorderRight: newValue,
      contentBorderBottom: newValue,
      contentBorderLeft: newValue,
    });
  };

  const changeAllIconMargin = newValue => {
    setAttributes({
      iconMarginTop: newValue,
      iconMarginRight: newValue,
      iconMarginBottom: newValue,
      iconMarginLeft: newValue,
    });
  };

  const changeAllIconPadding = newValue => {
    setAttributes({
      iconPaddingTop: newValue,
      iconPaddingRight: newValue,
      iconPaddingBottom: newValue,
      iconPaddingLeft: newValue,
    });
  };

  return (
    <InspectorControls keys="controls">
      <PanelBody>
        <BaseControl label={__("Accordion Types")} id="eb-accordion-type">
          <ButtonGroup id="eb-accordion-type">
            {ACCORDION_TYPES.map(item => (
              <Button
                isLarge
                isDefault={accordionType !== item.value}
                isPrimary={accordionType === item.value}
                onClick={() => setAttributes({ accordionType: item.value })}>
                {item.label}
              </Button>
            ))}
          </ButtonGroup>
        </BaseControl>

        <BaseControl id="eb-accordion-sortable" label={__("Accordion List")}>
          <SortableAccordions
            accordions={accordions}
            onDeleteAccordion={onDeleteAccordion}
            onSortEnd={onSortEnd}
          />
        </BaseControl>

        <ToggleControl
          label={__("Display Icon")}
          checked={displayIcon}
          onChange={() => setAttributes({ displayIcon: !displayIcon })}
        />

        {displayIcon && (
          <SelectWithIcon
            iconList={iconList}
            onSelectIcon={newIcon => setAttributes({ tabIcon: newIcon })}
          />
        )}

        {displayIcon && (
          <StaticIcon
            id="eb-accordion-tab-icon"
            label={__("Tab Icon")}
            icon={tabIcon}
          />
        )}

        {displayIcon && (
          <SelectWithIcon
            iconList={iconList}
            onSelectIcon={newIcon => setAttributes({ expandedIcon: newIcon })}
          />
        )}

        {displayIcon && (
          <StaticIcon
            id="eb-accordion-expand-icon"
            label={__("Expanded Icon")}
            icon={expandedIcon}
          />
        )}

        <TextControl
          label={__("Toggle Speed")}
          type="number"
          value={transitionDuration}
          onChange={newValue =>
            setAttributes({ transitionDuration: parseInt(newValue, 10) })
          }
        />

        <SelectControl
          label={__("Transition Timing Function")}
          value={transitionFunction}
          options={TRANSITION_TYPES}
          onChange={newValue => setAttributes({ transitionFunction: newValue })}
        />

        <SelectControl
          label={__("Select Style")}
          value={accordionStyle}
          options={ACCORDION_STYLES}
          onChange={newStyle => onStyleChange(newStyle)}
        />
      </PanelBody>

      <PanelBody title={__("Styles")}>
        <PanelBody title={__("General")} initialOpen={false}>
          <BaseControl
            label={__("Accordion Background Type")}
            id="eb-accordion-background-type">
            <ButtonGroup id="eb-accordion-background-type">
              {BACKGROUND_TYPE.map(item => (
                <Button
                  isLarge
                  isDefault={backgroundType !== item.value}
                  isPrimary={backgroundType === item.value}
                  onClick={() => setAttributes({ backgroundType: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {backgroundType === "fill" && (
            <PanelColorSettings
              title={__("Background Color")}
              colorSettings={[
                {
                  value: containerBackground,
                  onChange: newColor =>
                    setAttributes({ containerBackground: newColor }),
                  label: __("Background Color"),
                },
              ]}
            />
          )}

          {backgroundType === "gradient" && (
            <GradientColorControl
              onChange={newValue =>
                setAttributes({ containerGradient: newValue })
              }
            />
          )}

          {backgroundType === "gradient" && (
            <RangeControl
              label={__("Border Image Slice")}
              value={tabBorderImageSlice}
              onChange={newValue =>
                setAttributes({ tabBorderImageSlice: newValue })
              }
              min={0}
              max={50}
            />
          )}

          {backgroundType === "image" && (
            <MediaUpload
              onSelect={media =>
                setAttributes({
                  containerImageURL: media.url,
                  containerImageID: media.id,
                })
              }
              allowedTypes={["image"]}
              value={containerImageID}
              render={({ open }) =>
                !containerImageURL && (
                  <Button className="button-primary" onClick={open}>
                    Upload Image
                  </Button>
                )
              }
            />
          )}

          {containerImageURL && (
            <BaseControl
              label={__("Background Image")}
              id="eb-accordion-bg-image">
              <ImageAvatar
                imageUrl={containerImageURL}
                onDeleteImage={() => setAttributes({ containerImageURL: null })}
              />
            </BaseControl>
          )}

          {backgroundType === "image" &&
            containerImageURL && (
              <SelectControl
                label={__("Background Size")}
                value={containerBackgroundSize}
                options={BACKGROUND_SIZE}
                onChange={newSize =>
                  setAttributes({ containerBackgroundSize: newSize })
                }
              />
            )}

          {backgroundType === "image" &&
            containerImageURL && (
              <SelectControl
                label={__("Background Clip")}
                value={containerBackgroundClip}
                options={BACKGROUND_CLIP}
                onChange={newValue =>
                  setAttributes({ containerBackgroundClip: newValue })
                }
              />
            )}

          {backgroundType === "image" &&
            containerImageURL && (
              <SelectControl
                label={__("Background Repeat")}
                value={containerBackgroundRepeat}
                options={BACKGROUND_REPEAT}
                onChange={newValue =>
                  setAttributes({ containerBackgroundRepeat: newValue })
                }
              />
            )}

          {backgroundType === "image" &&
            containerImageURL && (
              <RangeControl
                label={__("Background Position X")}
                value={containerBackgroundPositionX}
                onChange={newValue =>
                  setAttributes({ containerBackgroundPositionX: newValue })
                }
                min={0}
                max={100}
              />
            )}

          {backgroundType === "image" &&
            containerImageURL && (
              <RangeControl
                label={__("Background Position Y")}
                value={containerBackgroundPositionY}
                onChange={newValue =>
                  setAttributes({ containerBackgroundPositionY: newValue })
                }
                min={0}
                max={100}
              />
            )}

          {backgroundType === "image" &&
            containerImageURL && (
              <SelectControl
                label={__("Background Attachment")}
                value={containerBackgoundAttachment}
                options={BACKGROUND_ATTACHMENT}
                onChange={newValue =>
                  setAttributes({ containerBackgoundAttachment: newValue })
                }
              />
            )}

          <BaseControl
            label={__("Container Margin")}
            id="eb-accordion-container-margin">
            <ToggleControl
              label={__("Linked")}
              checked={linkedContainerMargin}
              onChange={() =>
                setAttributes({ linkedContainerMargin: !linkedContainerMargin })
              }
            />

            <RangeControl
              label={__("Top")}
              value={containerMarginTop}
              onChange={newValue =>
                linkedContainerMargin
                  ? changeAllMargin(newValue)
                  : setAttributes({ containerMarginTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Right")}
              value={containerMarginRight}
              onChange={newValue =>
                linkedContainerMargin
                  ? changeAllMargin(newValue)
                  : setAttributes({ containerMarginRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Bottom")}
              value={containerMarginBottom}
              onChange={newValue =>
                linkedContainerMargin
                  ? changeAllMargin(newValue)
                  : setAttributes({ containerMarginBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={containerMarginLeft}
              onChange={newValue =>
                linkedContainerMargin
                  ? changeAllMargin(newValue)
                  : setAttributes({ containerMarginLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <BaseControl
            label={__("Container Padding")}
            id="eb-accordion-container-padding">
            <ToggleControl
              label={__("Linked")}
              checked={linkedContainerPadding}
              onChange={() =>
                setAttributes({
                  linkedContainerPadding: !linkedContainerPadding,
                })
              }
            />

            <RangeControl
              label={__("Top")}
              value={containerPaddingTop}
              onChange={newValue =>
                linkedContainerPadding
                  ? changeAllPadding(newValue)
                  : setAttributes({ containerPaddingTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Right")}
              value={containerPaddingRight}
              onChange={newValue =>
                linkedContainerPadding
                  ? changeAllPadding(newValue)
                  : setAttributes({ containerPaddingRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Bottom")}
              value={containerPaddingBottom}
              onChange={newValue =>
                linkedContainerPadding
                  ? changeAllPadding(newValue)
                  : setAttributes({ containerPaddingBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={containerPaddingLeft}
              onChange={newValue =>
                linkedContainerPadding
                  ? changeAllPadding(newValue)
                  : setAttributes({ containerPaddingLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <ToggleControl
            label={__("Display Container Border")}
            checked={displayContainerBorder}
            onChange={() =>
              setAttributes({ displayContainerBorder: !displayContainerBorder })
            }
          />

          {displayContainerBorder && (
            <SelectControl
              label={__("Border Type")}
              value={containerBorderType}
              options={BORDER_STYLES}
              onChange={newValue =>
                setAttributes({ containerBorderType: newValue })
              }
            />
          )}

          {displayContainerBorder && (
            <PanelColorSettings
              title={__("Border Color")}
              colorSettings={[
                {
                  value: containerBorderColor,
                  onChange: newColor =>
                    setAttributes({ containerBorderColor: newColor }),
                  label: __("Border Color"),
                },
              ]}
            />
          )}

          {displayContainerBorder && (
            <RangeControl
              label={__("Border Radius")}
              value={containerBorderRadius}
              onChange={newValue =>
                setAttributes({ containerBorderRadius: newValue })
              }
              min={0}
              max={100}
            />
          )}

          {displayContainerBorder && (
            <RangeControl
              label={__("Border Size")}
              value={containerBorderSize}
              onChange={newValue =>
                setAttributes({ containerBorderSize: newValue })
              }
              min={0}
              max={10}
            />
          )}

          <ToggleControl
            label={__("Display Container Shadow")}
            checked={displayContainerShadow}
            onChange={() =>
              setAttributes({ displayContainerShadow: !displayContainerShadow })
            }
          />

          {displayContainerShadow && (
            <PanelBody title={__("Container Shadow")}>
              <PanelColorSettings
                title={__("Shadow Color")}
                colorSettings={[
                  {
                    value: containerShadowColor,
                    onChange: newColor =>
                      setAttributes({ containerShadowColor: newColor }),
                    label: __("Shadow Color"),
                  },
                ]}
              />

              <RangeControl
                label={__("Horizontal Offset")}
                value={containerHOffset}
                onChange={newValue =>
                  setAttributes({ containerHOffset: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={containerVOffset}
                onChange={newValue =>
                  setAttributes({ containerVOffset: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Blur")}
                value={containerShadowBlur}
                onChange={newValue =>
                  setAttributes({ containerShadowBlur: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Spread")}
                value={containerShadowSpread}
                onChange={newValue =>
                  setAttributes({ containerShadowSpread: newValue })
                }
                min={0}
                max={10}
              />
            </PanelBody>
          )}
        </PanelBody>

        <PanelBody title={__("Tab Style")} initialOpen={false}>
          <BaseControl label={__("Title Level")} id="eb-accoridon-title-level">
            <ButtonGroup>
              {HEADERS.map(header => (
                <Button
                  isDefault={titleLevel !== header.value}
                  isPrimary={titleLevel === header.value}
                  onClick={() => setAttributes({ titleLevel: header.value })}>
                  {header.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <BaseControl label={__("Title Align ")} id="eb-accoridon-title-align">
            <ButtonGroup>
              {TITLE_ALIGNMENT.map(item => (
                <Button
                  isDefault={titleAlignment !== item.value}
                  isPrimary={titleAlignment === item.value}
                  onClick={() => setAttributes({ titleAlignment: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <PanelColorSettings
            title={__("Title Color")}
            colorSettings={[
              {
                value: titleColor,
                onChange: newColor => setAttributes({ titleColor: newColor }),
                label: __("Title Color"),
              },
            ]}
          />

          <ToggleControl
            label={__("Add Active Color")}
            checked={addActiveColor}
            onChange={() => setAttributes({ addActiveColor: !addActiveColor })}
          />

          {addActiveColor && (
            <PanelColorSettings
              title={__("Active Color Panel")}
              colorSettings={[
                {
                  value: activeColor,
                  onChange: newColor =>
                    setAttributes({ activeColor: newColor }),
                  label: __("Active Color"),
                },
              ]}
            />
          )}

          <ToggleControl
            label={__("Add Hover Color")}
            checked={addHoverColor}
            onChange={() => setAttributes({ addHoverColor: !addHoverColor })}
          />

          {addHoverColor && (
            <PanelColorSettings
              title={__("Hover Color")}
              colorSettings={[
                {
                  value: hoverColor,
                  onChange: newColor => setAttributes({ hoverColor: newColor }),
                  label: __("Hover Color"),
                },
              ]}
            />
          )}

          <BaseControl
            label={__("Title Background Type")}
            id="eb-accordion-title-bg-type">
            <ButtonGroup id="eb-accordion-title-bg-type">
              {TITLE_BACKGROUND_TYPE.map(item => (
                <Button
                  isLarge
                  isDefault={titleBackgroundType !== item.value}
                  isPrimary={titleBackgroundType === item.value}
                  onClick={() =>
                    setAttributes({ titleBackgroundType: item.value })
                  }>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {titleBackgroundType === "fill" && (
            <PanelColorSettings
              title={__("Title Background Color")}
              colorSettings={[
                {
                  value: titleBackgroundColor,
                  onChange: newColor =>
                    setAttributes({ titleBackgroundColor: newColor }),
                  label: __("Title Background Color"),
                },
              ]}
            />
          )}

          {titleBackgroundType === "gradient" && (
            <GradientColorControl
              label={__("Title Background Gradient")}
              onChange={newGradient =>
                setAttributes({ titleBackgroundGradient: newGradient })
              }
            />
          )}

          <RangeControl
            label={__("Tab Border Radius")}
            value={tabBorderRadius}
            onChange={newSize => setAttributes({ tabBorderRadius: newSize })}
            min={0}
            max={50}
          />

          <BaseControl label={__("Tab Margin")} id="eb-accordion-tab-margin">
            <ToggleControl
              label={__("Linked")}
              checked={linkedTabMargin}
              onChange={() =>
                setAttributes({ linkedTabMargin: !linkedTabMargin })
              }
            />
            <RangeControl
              label={__("Top")}
              value={tabMarginTop}
              onChange={newValue =>
                linkedTabMargin
                  ? changeAllTabMargin(newValue)
                  : setAttributes({ tabMarginTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Right")}
              value={tabMarginRight}
              onChange={newValue =>
                linkedTabMargin
                  ? changeAllTabMargin(newValue)
                  : setAttributes({ tabMarginRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Bottom")}
              value={tabMarginBottom}
              onChange={newValue =>
                linkedTabMargin
                  ? changeAllTabMargin(newValue)
                  : setAttributes({ tabMarginBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={tabMarginLeft}
              onChange={newValue =>
                linkedTabMargin
                  ? changeAllTabMargin(newValue)
                  : setAttributes({ tabMarginLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <BaseControl label={__("Tab Padding")}>
            <ToggleControl
              label={__("Linked")}
              checked={linkedTabPadding}
              onChange={() =>
                setAttributes({ linkedTabPadding: !linkedTabPadding })
              }
            />
            <RangeControl
              label={__("Top")}
              value={tabPaddingTop}
              onChange={newValue =>
                linkedTabPadding
                  ? changeAllTabPadding(newValue)
                  : setAttributes({ tabPaddingTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Tab Padding Right")}
              value={tabPaddingRight}
              onChange={newValue =>
                linkedTabPadding
                  ? changeAllTabPadding(newValue)
                  : setAttributes({ tabPaddingRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Tab Padding Bottom")}
              value={tabPaddingBottom}
              onChange={newValue =>
                linkedTabPadding
                  ? changeAllTabPadding(newValue)
                  : setAttributes({ tabPaddingBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={tabPaddingLeft}
              onChange={newValue =>
                linkedTabPadding
                  ? changeAllTabPadding(newValue)
                  : setAttributes({ tabPaddingLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <ToggleControl
            label={__("Display Tab Border")}
            checked={displayTabBorder}
            onChange={() =>
              setAttributes({ displayTabBorder: !displayTabBorder })
            }
          />

          {displayTabBorder && (
            <BaseControl
              label={__("Tab Border Color Type")}
              id="eb-accordion-tab-color-type">
              <ButtonGroup>
                {BACKGROUND_TYPE.map(item => (
                  <Button
                    isDefault={tabBorderColorType !== item.value}
                    isPrimary={tabBorderColorType === item.value}
                    onClick={() =>
                      setAttributes({ tabBorderColorType: item.value })
                    }>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>
          )}

          {displayTabBorder &&
            tabBorderColorType === "fill" && (
              <PanelColorSettings
                title={__("Border Color")}
                colorSettings={[
                  {
                    value: tabBorderColor,
                    onChange: newColor =>
                      setAttributes({ tabBorderColor: newColor }),
                    label: __("Border Color"),
                  },
                ]}
              />
            )}

          {displayTabBorder &&
            tabBorderColorType === "gradient" && (
              <GradientColorControl
                onChange={newValue =>
                  setAttributes({ tabBorderGradient: newValue })
                }
              />
            )}

          {displayTabBorder && (
            <RangeControl
              label={__("Tab Border Width")}
              value={tabBorderWidth}
              onChange={newValue => setAttributes({ tabBorderWidth: newValue })}
              min={0}
              max={10}
            />
          )}

          {displayTabBorder &&
            tabBorderColorType === "gradient" && (
              <RangeControl
                label={__("Tab Border Image Slice")}
                value={tabBorderImageSlice}
                onChange={newValue =>
                  setAttributes({ tabBorderImageSlice: newValue })
                }
                min={0}
                max={50}
              />
            )}

          {displayTabBorder && (
            <SelectControl
              label={__("Border Style")}
              value={tabBorderStyle}
              options={BORDER_STYLES}
              onChange={newStyle => setAttributes({ tabBorderStyle: newStyle })}
            />
          )}

          <ToggleControl
            label={__("Display Tab Shadow")}
            checked={displayTabShadow}
            onChange={() =>
              setAttributes({ displayTabShadow: !displayTabShadow })
            }
          />

          {displayTabShadow && (
            <PanelBody title={__("Tab Background Shadow")}>
              <PanelColorSettings
                title={__("Shadow Color")}
                colorSettings={[
                  {
                    value: tabShadowColor,
                    onChange: newColor =>
                      setAttributes({ tabShadowColor: newColor }),
                    label: __("Shadow Color"),
                  },
                ]}
              />

              <RangeControl
                label={__("Horizontal Offset")}
                value={tabHOffset}
                onChange={newValue => setAttributes({ tabHOffset: newValue })}
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={tabVOffset}
                onChange={newValue => setAttributes({ tabVOffset: newValue })}
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Blur")}
                value={tabShadowBlur}
                onChange={newValue =>
                  setAttributes({ tabShadowBlur: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Spread")}
                value={tabShadowSpread}
                onChange={newValue =>
                  setAttributes({ tabShadowSpread: newValue })
                }
                min={0}
                max={10}
              />
            </PanelBody>
          )}
        </PanelBody>

        <PanelBody title={__("Content Style")} initialOpen={false}>
          <RangeControl
            label={__("Content Font Size")}
            value={contentFontSize}
            onChange={newSize => setAttributes({ contentFontSize: newSize })}
            min={8}
            max={64}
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

          <BaseControl label={__("Content Margin")}>
            <ToggleControl
              label={__("Linked")}
              checked={linkedContentMargin}
              onChange={() =>
                setAttributes({ linkedContentMargin: !linkedContentMargin })
              }
            />

            <RangeControl
              label={__("Top")}
              value={contentMarginTop}
              onChange={newValue =>
                linkedContentMargin
                  ? changeAllContentMargin(newValue)
                  : setAttributes({ contentMarginTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Right")}
              value={contentMarginRight}
              onChange={newValue =>
                linkedContentMargin
                  ? changeAllContentMargin(newValue)
                  : setAttributes({ contentMarginRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Bottom")}
              value={contentMarginBottom}
              onChange={newValue =>
                linkedContentMargin
                  ? changeAllContentMargin(newValue)
                  : setAttributes({ contentMarginBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={contentMarginLeft}
              onChange={newValue =>
                linkedContentMargin
                  ? changeAllContentMargin(newValue)
                  : setAttributes({ contentMarginLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <BaseControl
            label={__("Content Padding")}
            id="eb-accordion-content-padding">
            <ToggleControl
              label={__("Linked")}
              checked={linkedContentPadding}
              onChange={() =>
                setAttributes({ linkedContentPadding: !linkedContentPadding })
              }
            />

            <RangeControl
              label={__("Top")}
              value={contentPaddingTop}
              onChange={newValue =>
                linkedContentPadding
                  ? changeAllContentPadding(newValue)
                  : setAttributes({ contentPaddingTop: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Right")}
              value={contentPaddingRight}
              onChange={newValue =>
                linkedContentPadding
                  ? changeAllContentPadding(newValue)
                  : setAttributes({ contentPaddingRight: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Bottom")}
              value={contentPaddingBottom}
              onChange={newValue =>
                linkedContentPadding
                  ? changeAllContentPadding(newValue)
                  : setAttributes({ contentPaddingBottom: newValue })
              }
              min={0}
              max={100}
            />

            <RangeControl
              label={__("Left")}
              value={contentPaddingLeft}
              onChange={newValue =>
                linkedContentPadding
                  ? changeAllContentPadding(newValue)
                  : setAttributes({ contentPaddingLeft: newValue })
              }
              min={0}
              max={100}
            />
          </BaseControl>

          <BaseControl
            label={__("Content Background Type")}
            id="eb-content-bg-type">
            <ButtonGroup id="eb-content-bg-type">
              {TITLE_BACKGROUND_TYPE.map(item => (
                <Button
                  isLarge
                  isDefault={contentBackgroundType !== item.value}
                  isPrimary={contentBackgroundType === item.value}
                  onClick={() =>
                    setAttributes({ contentBackgroundType: item.value })
                  }>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {contentBackgroundType === "fill" && (
            <PanelColorSettings
              title={__("Background Color")}
              colorSettings={[
                {
                  value: contentBackgroundColor,
                  onChange: newColor =>
                    setAttributes({ contentBackgroundColor: newColor }),
                  label: __("Background Color"),
                },
              ]}
            />
          )}

          {contentBackgroundType === "gradient" && (
            <GradientColorControl
              onChange={newValue =>
                setAttributes({ contentGradient: newValue })
              }
            />
          )}

          <ToggleControl
            label={__("Display Content Border")}
            checked={displayContentBorder}
            onChange={() =>
              setAttributes({ displayContentBorder: !displayContentBorder })
            }
          />

          {displayContentBorder && (
            <PanelColorSettings
              title={__("Border Color")}
              colorSettings={[
                {
                  value: contentBorderColor,
                  onChange: newColor =>
                    setAttributes({ contentBorderColor: newColor }),
                  label: __("Border Color"),
                },
              ]}
            />
          )}

          {displayContentBorder && (
            <BaseControl
              label={__("Content Border")}
              id="eb-accordion-content-border">
              <ToggleControl
                label={__("Linked")}
                checked={linkedContentBorder}
                onChange={() =>
                  setAttributes({ linkedContentBorder: !linkedContentBorder })
                }
              />

              <RangeControl
                label={__("Top")}
                value={contentBorderTop}
                onChange={newValue =>
                  linkedContentBorder
                    ? changeAllContentBorder(newValue)
                    : setAttributes({ contentBorderTop: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Right")}
                value={contentBorderRight}
                onChange={newValue =>
                  linkedContentBorder
                    ? changeAllContentBorder(newValue)
                    : setAttributes({ contentBorderRight: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Bottom")}
                value={contentBorderBottom}
                onChange={newValue =>
                  linkedContentBorder
                    ? changeAllContentBorder(newValue)
                    : setAttributes({ contentBorderBottom: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("ContenLeft")}
                value={contentBorderLeft}
                onChange={newValue =>
                  linkedContentBorder
                    ? changeAllContentBorder(newValue)
                    : setAttributes({ contentBorderLeft: newValue })
                }
                min={0}
                max={100}
              />
            </BaseControl>
          )}

          <ToggleControl
            label={__("Display Content Shadow")}
            checked={displayContentShadow}
            onChange={() =>
              setAttributes({ displayContentShadow: !displayContentShadow })
            }
          />

          {displayContentShadow && (
            <PanelBody title={__("Content Shadow")}>
              <PanelColorSettings
                title={__("Shadow Color")}
                colorSettings={[
                  {
                    value: contentShadowColor,
                    onChange: newColor =>
                      setAttributes({ contentShadowColor: newColor }),
                    label: __("Sahdow Color"),
                  },
                ]}
              />

              <RangeControl
                label={__("Horizontal Offset")}
                value={contentHOffset}
                onChange={newValue =>
                  setAttributes({ contentHOffset: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={contentVOffset}
                onChange={newValue =>
                  setAttributes({ contentVOffset: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Blur")}
                value={contentShadowBlur}
                onChange={newValue =>
                  setAttributes({ contentShadowBlur: newValue })
                }
                min={0}
                max={10}
              />

              <RangeControl
                label={__("Shadow Spread")}
                value={contentShadowSpread}
                onChange={newValue =>
                  setAttributes({ contentShadowSpread: newValue })
                }
                min={0}
                max={10}
              />
            </PanelBody>
          )}
        </PanelBody>

        {displayIcon && (
          <PanelBody title={__("Icon Style")} initialOpen={false}>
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

            <RangeControl
              label={__("Icon Size")}
              value={iconSize}
              onChange={newSize => setAttributes({ iconSize: newSize })}
              min={0}
              max={64}
            />

            <BaseControl
              label={__("Icon Margin")}
              id="eb-accordion-icon-margin">
              <ToggleControl
                label={__("Linked")}
                checked={linkedIconMargin}
                onChange={() =>
                  setAttributes({ linkedIconMargin: !linkedIconMargin })
                }
              />

              <RangeControl
                label={__("Top")}
                value={iconMarginTop}
                onChange={newValue =>
                  linkedIconMargin
                    ? changeAllIconMargin(newValue)
                    : setAttributes({ iconMarginTop: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Right")}
                value={iconMarginRight}
                onChange={newValue =>
                  linkedIconMargin
                    ? changeAllIconMargin(newValue)
                    : setAttributes({ iconMarginRight: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Bottom")}
                value={iconMarginBottom}
                onChange={newValue =>
                  linkedIconMargin
                    ? changeAllIconMargin(newValue)
                    : setAttributes({ iconMarginBottom: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Left")}
                value={iconMarginLeft}
                onChange={newValue =>
                  linkedIconMargin
                    ? changeAllIconMargin(newValue)
                    : setAttributes({ iconMarginLeft: newValue })
                }
                min={0}
                max={100}
              />
            </BaseControl>

            <BaseControl
              label={__("Icon Padding")}
              id="eb-accordion-icon-padding">
              <ToggleControl
                label={__("Linked")}
                checked={linkedIconPadding}
                onChange={() =>
                  setAttributes({ linkedIconPadding: !linkedIconPadding })
                }
              />

              <RangeControl
                label={__("Top")}
                value={iconPaddingTop}
                onChange={newValue =>
                  linkedIconPadding
                    ? changeAllIconPadding(newValue)
                    : setAttributes({ iconPaddingTop: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Right")}
                value={iconPaddingRight}
                onChange={newValue =>
                  linkedIconPadding
                    ? changeAllIconPadding(newValue)
                    : setAttributes({ iconPaddingRight: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Bottom")}
                value={iconPaddingBottom}
                onChange={newValue =>
                  linkedIconPadding
                    ? changeAllIconPadding(newValue)
                    : setAttributes({ iconPaddingBottom: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Left")}
                value={iconPaddingLeft}
                onChange={newValue =>
                  linkedIconPadding
                    ? changeAllIconPadding(newValue)
                    : setAttributes({ iconPaddingLeft: newValue })
                }
                min={0}
                max={100}
              />
            </BaseControl>

            <BaseControl
              label={__("Icon Background Type")}
              id="eb-accordion-icon-bg-type">
              <ButtonGroup id="eb-accordion-icon-bg-type">
                {TITLE_BACKGROUND_TYPE.map(item => (
                  <Button
                    isLarge
                    isDefault={iconBackgroundType !== item.value}
                    isPrimary={iconBackgroundType === item.value}
                    onClick={() =>
                      setAttributes({ iconBackgroundType: item.value })
                    }>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>

            {iconBackgroundType === "fill" && (
              <PanelColorSettings
                title={__("Icon Background Color")}
                colorSettings={[
                  {
                    value: iconBackgroundColor,
                    onChange: newColor =>
                      setAttributes({ iconBackgroundColor: newColor }),
                    label: __("Icon Background Color"),
                  },
                ]}
              />
            )}

            {iconBackgroundType === "gradient" && (
              <GradientColorControl
                label={__("Icon Background Gradient")}
                onChange={newGradient =>
                  setAttributes({ iconGradient: newGradient })
                }
              />
            )}

            <RangeControl
              label={__("Icon Background Radius")}
              value={iconBorderRadius}
              onChange={newValue =>
                setAttributes({ iconBorderRadius: newValue })
              }
              min={0}
              max={50}
            />

            <BaseControl
              label={__("Icon Position")}
              id="eb-accordion-icon-position">
              <ButtonGroup id="eb-accordion-icon-position">
                {ICON_POSITIONS.map(item => (
                  <Button
                    isLarge
                    isDefault={iconPosition !== item.value}
                    isPrimary={iconPosition === item.value}
                    onClick={() => setAttributes({ iconPosition: item.value })}>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>

            <ToggleControl
              label={__("Display Icon Background Shadow")}
              checked={displayIconShadow}
              onChange={() =>
                setAttributes({ displayIconShadow: !displayIconShadow })
              }
            />

            {displayIconShadow && (
              <PanelBody title={__("Icon Background Shadow")}>
                <PanelColorSettings
                  title={__("Shadow Color")}
                  colorSettings={[
                    {
                      value: iconShadowColor,
                      onChange: newColor =>
                        setAttributes({ iconShadowColor: newColor }),
                      label: __("Border Color"),
                    },
                  ]}
                />

                <RangeControl
                  label={__("Horizontal Offset")}
                  value={iconHOffset}
                  onChange={newValue =>
                    setAttributes({ iconHOffset: newValue })
                  }
                  min={0}
                  max={10}
                />

                <RangeControl
                  label={__("Vertical Offset")}
                  value={iconVOffset}
                  onChange={newValue =>
                    setAttributes({ iconVOffset: newValue })
                  }
                  min={0}
                  max={10}
                />

                <RangeControl
                  label={__("Shadow Blur")}
                  value={iconShadowBlur}
                  onChange={newValue =>
                    setAttributes({ iconShadowBlur: newValue })
                  }
                  min={0}
                  max={10}
                />

                <RangeControl
                  label={__("Shadow Spread")}
                  value={iconShadowSpread}
                  onChange={newValue =>
                    setAttributes({ iconShadowSpread: newValue })
                  }
                  min={0}
                  max={10}
                />
              </PanelBody>
            )}
          </PanelBody>
        )}
      </PanelBody>
    </InspectorControls>
  );
};

export default Inspector;
