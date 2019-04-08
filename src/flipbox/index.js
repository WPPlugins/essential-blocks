/*
 * Internal dependencies
 */
import { ATTRIBUTES } from "./attributes";
import { FlipboxIcon } from "../util/icons";
import {
  FLIPBOX_SIDES,
  FLIPBOX_TYPE,
  BORDER_STYLES,
  ICON_TYPE,
  LINK_TYPE,
  ICON_POSITIONS,
  BUTTON_STYLES,
  BACKGROUND_TYPE,
  BACKGROUND_SIZE,
  FLIPBOX_STYLES,
} from "./components/constants";
import SelectWithIcon from "../util/select-with-icon/select-with-icon";
import iconList from "../assets/js/fa-icon-list";
import ImageAvater from "../util/image-avatar/ImageAvater";
import FlipboxContent from "./components/flipbox-content";
import FlipboxWrapper from "./components/flipbox-wrapper";
import { StaticIcon } from "./components/static-icon";
import { FlipboxButton } from "./components/flipbox-button";
import DimentionControl from "../util/dimention-control/DimentionContol";
import GradientColorControl from "../util/gradient-color-controller";
import {
  getFlipTransform,
  getButtonClasses,
  getBackgroundImage,
} from "./components/helper";

/**
 * Import styles
 */
import { mint, tangelo, royal } from "./components/demo-styles";
import "./style.scss";

/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;
const {
  PanelBody,
  SelectControl,
  Button,
  TextControl,
  TextareaControl,
  RangeControl,
  ToggleControl,
  ButtonGroup,
  BaseControl,
} = wp.components;
const { InspectorControls, MediaUpload, PanelColorSettings } = wp.editor;

export const edit = ({ attributes, setAttributes, isSelected }) => {
  const {
    flipboxStyle,
    boxHeight,
    boxWidth,
    isHover,
    flipType,
    selectedSide,
    frontIconOrImage,
    frontIcon,
    frontImageUrl,
    frontImageId,
    backIconOrImage,
    backIcon,
    backImageUrl,
    backImageId,
    frontTitle,
    frontContent,
    backTitle,
    backContent,
    frontImageSize,
    backImageSize,
    frontBackground,
    backBackground,
    displayBorder,
    borderStyle,
    borderColor,
    borderWidth,
    borderRadius,
    addLink,
    linkType,
    buttonText,
    buttonIcon,
    buttonIconPos,
    link,
    frontTitleColor,
    backTitleColor,
    frontContentColor,
    backContentColor,
    frontImageRadius,
    backImageRadius,
    frontIconSize,
    backIconSize,
    frontIconColor,
    backIconColor,
    displayShadow,
    boxShadowColor,
    shadowVOffset,
    shadowHOffset,
    shadowSpread,
    shadowBlur,
    buttonStyle,
    buttonClasses,
    buttonBackground,
    buttonColor,
    buttonSize,
    buttonBorderSize,
    buttonBorderColor,
    buttonBorderType,
    buttonBorderRadius,
    buttonPaddingTop,
    buttonPaddingRight,
    buttonPaddingBottom,
    buttonPaddingLeft,
    btnShadowColor,
    btnShadowVOffset,
    btnShadowHOffset,
    btnShadowBlur,
    btnShadowSpread,
    frontIconBackground,
    frontIconPadding,
    frontIconBorderRadius,
    frontIconTopMargin,
    frontIconBorderSize,
    frontIconBorderType,
    frontIconBorderColor,
    displayFrontIconBorder,
    backIconBackground,
    backIconPadding,
    backIconBorderRadius,
    backIconTopMargin,
    backIconBorderSize,
    backIconBorderType,
    backIconBorderColor,
    displayBackIconBorder,
    frontBackgroundType,
    frontBackgroundGradient,
    backBackgroundType,
    backBackgroundGradient,
    transitionSpeed,
    frontBackgroundImageID,
    frontBackgroundImageURL,
    frontBackgroundSize,
    backBackgroundImageID,
    backBackgroundImageURL,
    backBackgroundSize,
    frontBackgroundOpacity,
    backBackgroundOpacity,
  } = attributes;

  const flipContainerStyle = {
    height: boxHeight,
    width: boxWidth,
  };

  const flipperStyle = {
    transform: isHover ? getFlipTransform(flipType) : "",
    transition: `${transitionSpeed / 10}s`,
  };

  const frontStyle = {
    height: boxHeight,
    width: boxWidth,
    backgroundImage: getBackgroundImage(
      frontBackgroundType,
      frontBackgroundGradient,
      frontBackgroundImageURL,
    ),
    backgroundSize: frontBackgroundSize,
    opacity: `${frontBackgroundOpacity / 10}`, // change it to fraction when RangeController supports
    backgroundColor:
      frontBackgroundType === "fill" ? frontBackground : "transparent",
    borderStyle: borderStyle,
    borderColor: borderColor,
    borderWidth: `${borderWidth}px`,
    borderRadius: `${borderRadius}%`,
    boxShadow: displayShadow
      ? `${shadowVOffset}px ${shadowHOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
      : "none",
  };

  const frontImageStyle = {
    height: `${frontImageSize}px`,
    width: `${frontImageSize}px`,
    borderRadius: `${frontImageRadius}%`,
  };

  const frontIconStyle = {
    fontSize: `${frontIconSize}px`,
    color: frontIconColor,
    borderRadius: `${frontIconBorderRadius}%`,
    background: frontIconBackground,
    padding: `${frontIconPadding}px`,
    marginTop: frontIconTopMargin,
    border: displayFrontIconBorder
      ? `${frontIconBorderSize}px ${frontIconBorderType} ${frontIconBorderColor}`
      : "none",
  };

  const frontTitleStyle = {
    color: frontTitleColor,
  };

  const frontContentStyle = {
    color: frontContentColor,
  };

  const backStyle = {
    height: boxHeight,
    width: boxWidth,
    backgroundImage: getBackgroundImage(
      backBackgroundType,
      backBackgroundGradient,
      backBackgroundImageURL,
    ),
    backgroundSize: backBackgroundSize,
    opacity: `${backBackgroundOpacity / 10}`, // ? change it to fraction when RangeControl supports fraction
    backgroundColor:
      backBackgroundType === "fill" ? backBackground : "transparent",
    borderStyle: borderStyle,
    borderColor: borderColor,
    borderWidth: `${borderWidth}px`,
    borderRadius: `${borderRadius}%`,
    //  ? move it to helper file
    transform:
      (flipType === "flip-up" && "rotateX(-180deg)") ||
      (flipType === "flip-bottom" && "roateX(180deg)") ||
      ((flipType === "zoom-in" || flipType === "zoom-out") && "none"),
    zIndex:
      isHover && (flipType === "zoom-in" || flipType === "zoom-out" ? 5 : 0),
    boxShadow: displayShadow
      ? `${shadowVOffset}px ${shadowHOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
      : "none",
  };

  const backImageStyle = {
    height: `${backImageSize}px`,
    width: `${backImageSize}px`,
    borderRadius: `${backImageRadius}%`,
  };

  const backIconStyle = {
    fontSize: `${backIconSize}px`,
    color: backIconColor,
    borderRadius: `${backIconBorderRadius}%`,
    background: backIconBackground,
    padding: `${backIconPadding}px`,
    marginTop: backIconTopMargin,
    border: displayBackIconBorder
      ? `${backIconBorderSize}px ${backIconBorderType} ${backIconBorderColor}`
      : "none",
  };

  const backTitleStyle = {
    color: backTitleColor,
  };

  const backContentStyle = {
    color: backContentColor,
  };

  // Empty button object for custom styling
  const backButtonStyle =
    buttonStyle === "custom"
      ? {
          background: buttonBackground,
          color: buttonColor,
          width: `${buttonSize}%`,
          border: `${buttonBorderSize}px ${buttonBorderType} ${buttonBorderColor}`,
          borderRadius: `${buttonBorderRadius}%`,
          padding: `${buttonPaddingTop}px ${buttonPaddingRight}px ${buttonPaddingBottom}px ${buttonPaddingLeft}px`,
          boxShadow: `${btnShadowVOffset}px ${btnShadowHOffset}px ${btnShadowBlur}px ${btnShadowSpread}px ${btnShadowColor}`,
        }
      : {};

  // Genereate different button styles
  const handleButtonStyle = newStyle => {
    const buttonStyle = newStyle;
    const buttonClasses = getButtonClasses(newStyle);

    setAttributes({ buttonStyle, buttonClasses });
  };

  const onStyleChange = newStyle => {
    switch (newStyle) {
      case "default":
        setAttributes({ flipboxStyle: "default" });
        break;

      case "mint":
        setAttributes({ ...attributes, ...mint });
        break;

      case "tangelo": {
        setAttributes({ ...attributes, ...tangelo });
        break;
      }

      case "royal": {
        setAttributes({ ...attributes, ...royal });
        break;
      }

      default:
        break;
    }
  };

  return [
    isSelected && (
      <InspectorControls keys="controls">
        <PanelBody title={__("Flipbox setting")}>
          {/*
            <SelectControl
              label={__("Flipbox Style")}
              value={flipboxStyle}
              options={FLIPBOX_STYLES}
              onChange={newStyle => onStyleChange(newStyle)}
            />
        */}

          <RangeControl
            label={__("Box Height")}
            value={boxHeight}
            onChange={newSize => setAttributes({ boxHeight: newSize })}
            min={0}
            max={400}
          />

          <RangeControl
            label={__("Box Width")}
            value={boxWidth}
            onChange={newSize => setAttributes({ boxWidth: newSize })}
            min={0}
            max={400}
          />

          <SelectControl
            label={__("Flipbox Type")}
            value={flipType}
            options={FLIPBOX_TYPE}
            onChange={newStyle => setAttributes({ flipType: newStyle })}
          />

          <RangeControl
            label={__("Transition Speed")}
            value={transitionSpeed}
            onChange={newValue => {
              let transitionSpeed = newValue;
              setAttributes({ transitionSpeed });
            }}
            min={0}
            max={20}
          />

          <BaseControl label={__("Select Side")} id="eb-flipbox-selected-side">
            <ButtonGroup id="eb-flipbox-selected-side">
              {FLIPBOX_SIDES.map(item => (
                <Button
                  isLarge
                  isPrimary={selectedSide === item.value}
                  isDefault={selectedSide !== item.value}
                  onClick={() => setAttributes({ selectedSide: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {selectedSide === "front" && (
            <React.Fragment>
              <BaseControl label={__("Icon Type")} id="eb-flipbox-icon-type">
                <ButtonGroup id="eb-flipbox-icon-type">
                  {ICON_TYPE.map(item => (
                    <Button
                      isLarge
                      isPrimary={frontIconOrImage === item.value}
                      isDefault={frontIconOrImage !== item.value}
                      onClick={() =>
                        setAttributes({ frontIconOrImage: item.value })
                      }>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>

              {frontIconOrImage === "icon" && (
                <React.Fragment>
                  <BaseControl
                    label={__("Select Front Icon")}
                    id="eb-flipbox-front-icon">
                    <SelectWithIcon
                      iconList={iconList}
                      onSelectIcon={iconName =>
                        setAttributes({ frontIcon: iconName })
                      }
                    />
                  </BaseControl>

                  {frontIcon && (
                    <React.Fragment>
                      <BaseControl
                        label={__("Selected Icon")}
                        id="eb-selected-front-icon">
                        <StaticIcon icon={frontIcon} />
                      </BaseControl>

                      <RangeControl
                        label={__("Icon Size")}
                        value={frontIconSize}
                        onChange={newSize =>
                          setAttributes({ frontIconSize: newSize })
                        }
                        min={8}
                        max={64}
                      />

                      <PanelColorSettings
                        title={__("Front Icon Color")}
                        colorSettings={[
                          {
                            value: frontIconColor,
                            onChange: newColor =>
                              setAttributes({ frontIconColor: newColor }),
                            label: __("Front Icon Color"),
                          },
                        ]}
                      />

                      <PanelColorSettings
                        title={__("Front Icon Background")}
                        colorSettings={[
                          {
                            value: frontIconBackground,
                            onChange: newColor =>
                              setAttributes({ frontIconBackground: newColor }),
                            label: __("Front Icon Background"),
                          },
                        ]}
                      />

                      <RangeControl
                        label={__("Front Icon Padding")}
                        value={frontIconPadding}
                        onChange={newValue =>
                          setAttributes({ frontIconPadding: newValue })
                        }
                        min={0}
                        max={100}
                      />

                      <RangeControl
                        label={__("Front Icon Top Margin")}
                        value={frontIconTopMargin}
                        onChange={newValue =>
                          setAttributes({ frontIconTopMargin: newValue })
                        }
                        min={0}
                        max={100}
                      />

                      <ToggleControl
                        label={__("Display Icon Border")}
                        checked={displayFrontIconBorder}
                        onChange={() =>
                          setAttributes({
                            displayFrontIconBorder: !displayFrontIconBorder,
                          })
                        }
                      />

                      {displayFrontIconBorder && (
                        <React.Fragment>
                          <RangeControl
                            label={__("Front Icon Border Size")}
                            value={frontIconBorderSize}
                            onChange={newValue =>
                              setAttributes({ frontIconBorderSize: newValue })
                            }
                            min={0}
                            max={30}
                          />

                          <RangeControl
                            label={__("Front Icon Border Radius")}
                            value={frontIconBorderRadius}
                            onChange={newValue =>
                              setAttributes({ frontIconBorderRadius: newValue })
                            }
                            min={0}
                            max={50}
                          />

                          <SelectControl
                            label={__("Front Icon Border Type")}
                            value={frontIconBorderType}
                            options={BORDER_STYLES}
                            onChange={newValue =>
                              setAttributes({ frontIconBorderType: newValue })
                            }
                          />

                          <PanelColorSettings
                            title={__("Front Icon Border Color")}
                            colorSettings={[
                              {
                                value: frontIconBorderColor,
                                onChange: newColor =>
                                  setAttributes({
                                    frontIconBorderColor: newColor,
                                  }),
                                label: __("Front Icon Border Color"),
                              },
                            ]}
                          />
                        </React.Fragment>
                      )}
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}

              {frontIconOrImage === "image" && (
                <BaseControl
                  label={__("Flipbox Image")}
                  id="eb-flipbox-front-image">
                  {frontImageUrl ? (
                    <React.Fragment>
                      <ImageAvater
                        imageUrl={frontImageUrl}
                        onDeleteImage={() =>
                          setAttributes({ frontImageUrl: null })
                        }
                      />

                      <RangeControl
                        label={__("Image Size")}
                        value={frontImageSize}
                        onChange={newSize =>
                          setAttributes({ frontImageSize: newSize })
                        }
                        min={0}
                        max={300}
                      />

                      <RangeControl
                        label={__("Border Radius")}
                        value={frontImageRadius}
                        onChange={newValue =>
                          setAttributes({ frontImageRadius: newValue })
                        }
                        min={0}
                        max={50}
                      />
                    </React.Fragment>
                  ) : (
                    <MediaUpload
                      onSelect={media =>
                        setAttributes({
                          frontImageId: media.id,
                          frontImageUrl: media.url,
                        })
                      }
                      type="image"
                      value={frontImageId}
                      render={({ open }) =>
                        !frontImageUrl && (
                          <Button isDefault onClick={open}>
                            Upload Image
                          </Button>
                        )
                      }
                    />
                  )}
                </BaseControl>
              )}
            </React.Fragment>
          )}

          {selectedSide === "back" && (
            <React.Fragment>
              <BaseControl label={__("Icon Type")} id="eb-flipbox-icon-type">
                <ButtonGroup id="eb-flipbox-icon-type">
                  {ICON_TYPE.map(item => (
                    <Button
                      isLarge
                      isPrimary={backIconOrImage === item.value}
                      isDefault={backIconOrImage !== item.value}
                      onClick={() =>
                        setAttributes({ backIconOrImage: item.value })
                      }>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>

              {backIconOrImage === "icon" && (
                <React.Fragment>
                  <BaseControl
                    label={__("Select Back Icon")}
                    id="eb-flipbox-back-icon">
                    <SelectWithIcon
                      iconList={iconList}
                      selectedIcon={backIcon}
                      onSelectIcon={iconName =>
                        setAttributes({ backIcon: iconName })
                      }
                    />
                  </BaseControl>

                  {backIcon && (
                    <React.Fragment>
                      <BaseControl
                        label={__("Selected Icon")}
                        id="eb-selected-back-icon">
                        <StaticIcon icon={backIcon} />
                      </BaseControl>

                      <RangeControl
                        label={__("Icon Size")}
                        value={backIconSize}
                        onChange={newSize =>
                          setAttributes({ backIconSize: newSize })
                        }
                        min={8}
                        max={64}
                      />

                      <PanelColorSettings
                        title={__("Back Icon Color")}
                        colorSettings={[
                          {
                            value: backIconColor,
                            onChange: newColor =>
                              setAttributes({
                                backIconColor: newColor,
                              }),
                            label: __("Back Icon Color"),
                          },
                        ]}
                      />

                      <PanelColorSettings
                        title={__("Back Icon Background")}
                        colorSettings={[
                          {
                            value: backIconBackground,
                            onChange: newColor =>
                              setAttributes({
                                backIconBackground: newColor,
                              }),
                            label: __("Back Icon Background"),
                          },
                        ]}
                      />

                      <RangeControl
                        label={__("Back Icon Padding")}
                        value={backIconPadding}
                        onChange={newValue =>
                          setAttributes({ backIconPadding: newValue })
                        }
                        min={0}
                        max={100}
                      />

                      <RangeControl
                        label={__("Back Icon Top Margin")}
                        value={backIconTopMargin}
                        onChange={newValue =>
                          setAttributes({ backIconTopMargin: newValue })
                        }
                        min={0}
                        max={100}
                      />

                      <ToggleControl
                        label={__("Display Icon Border")}
                        checked={displayBackIconBorder}
                        onChange={() =>
                          setAttributes({
                            displayBackIconBorder: !displayBackIconBorder,
                          })
                        }
                      />

                      {displayBackIconBorder && (
                        <React.Fragment>
                          <RangeControl
                            label={__("Back Icon Border Size")}
                            value={backIconBorderSize}
                            onChange={newValue =>
                              setAttributes({ backIconBorderSize: newValue })
                            }
                            min={0}
                            max={30}
                          />

                          <RangeControl
                            label={__("Back Icon Border Radius")}
                            value={backIconBorderRadius}
                            onChange={newValue =>
                              setAttributes({ backIconBorderRadius: newValue })
                            }
                            min={0}
                            max={50}
                          />

                          <SelectControl
                            label={__("Back Icon Border Type")}
                            value={backIconBorderType}
                            options={BORDER_STYLES}
                            onChange={newValue =>
                              setAttributes({ backIconBorderType: newValue })
                            }
                          />

                          <PanelColorSettings
                            title={__("Back Icon Border Color")}
                            colorSettings={[
                              {
                                value: backIconBorderColor,
                                onChange: newColor =>
                                  setAttributes({
                                    backIconBorderColor: newColor,
                                  }),
                                label: __("Back Icon Border Color"),
                              },
                            ]}
                          />
                        </React.Fragment>
                      )}
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}

              {backIconOrImage === "image" && (
                <BaseControl
                  label={__("Flipbox Image")}
                  id="eb-flipbox-back-image">
                  {backImageUrl ? (
                    <React.Fragment>
                      <ImageAvater
                        imageUrl={backImageUrl}
                        onDeleteImage={() =>
                          setAttributes({ backImageUrl: null })
                        }
                      />
                      <RangeControl
                        label={__("Image Size")}
                        value={backImageSize}
                        onChange={newSize =>
                          setAttributes({ backImageSize: newSize })
                        }
                        min={0}
                        max={300}
                      />

                      <RangeControl
                        label={__("Border Radius")}
                        value={backImageRadius}
                        onChange={newValue =>
                          setAttributes({ backImageRadius: newValue })
                        }
                        min={0}
                        max={50}
                      />
                    </React.Fragment>
                  ) : (
                    <MediaUpload
                      onSelect={media =>
                        setAttributes({
                          backImageId: media.id,
                          backImageUrl: media.url,
                        })
                      }
                      type="image"
                      value={backImageId}
                      render={({ open }) =>
                        !backImageUrl && (
                          <Button isDefault onClick={open}>
                            Upload Image
                          </Button>
                        )
                      }
                    />
                  )}
                </BaseControl>
              )}
            </React.Fragment>
          )}
        </PanelBody>

        <PanelBody title="Flipbox Content">
          {selectedSide === "front" && (
            <React.Fragment>
              <TextControl
                label={__("Front Title")}
                value={frontTitle}
                onChange={newText => setAttributes({ frontTitle: newText })}
              />

              <TextareaControl
                label={__("Front Content")}
                value={frontContent}
                onChange={newText => setAttributes({ frontContent: newText })}
              />
            </React.Fragment>
          )}
          {selectedSide === "back" && (
            <React.Fragment>
              <TextControl
                label={__("Back Title")}
                value={backTitle}
                onChange={newText => setAttributes({ backTitle: newText })}
              />

              <TextareaControl
                label={__("Back Content")}
                value={backContent}
                onChange={newText => setAttributes({ backContent: newText })}
              />
            </React.Fragment>
          )}
        </PanelBody>

        <PanelBody title={__("Flipbox Style")} initialOpen={false}>
          <BaseControl
            label={__("Front Background Type")}
            id="eb-flipbox-front-background-type">
            <ButtonGroup id="eb-flipbox-front-background-type">
              {BACKGROUND_TYPE.map(item => (
                <Button
                  isLarge
                  isPrimary={frontBackgroundType === item.value}
                  isDefault={frontBackgroundType !== item.value}
                  onClick={() =>
                    setAttributes({ frontBackgroundType: item.value })
                  }>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {frontBackgroundType === "fill" && (
            <PanelColorSettings
              title={__("Front Background")}
              colorSettings={[
                {
                  value: frontBackground,
                  onChange: newColor =>
                    setAttributes({
                      frontBackground: newColor,
                    }),
                  label: __("Front Background"),
                },
              ]}
            />
          )}

          {frontBackgroundType === "gradient" && (
            <GradientColorControl
              onChange={newValue =>
                setAttributes({ frontBackgroundGradient: newValue })
              }
            />
          )}

          {frontBackgroundType === "image" && (
            <MediaUpload
              onSelect={media => {
                setAttributes({
                  frontBackgroundImageID: media.id,
                  frontBackgroundImageURL: media.url,
                });
              }}
              type="image"
              value={frontBackgroundImageID}
              render={({ open }) =>
                !frontBackgroundImageID && (
                  <Button isDefault onClick={open}>
                    Upload Image
                  </Button>
                )
              }
            />
          )}

          {frontBackgroundImageID && (
            <React.Fragment>
              <ImageAvater
                imageUrl={frontBackgroundImageURL}
                onDeleteImage={() =>
                  setAttributes({
                    frontBackgroundImageID: null,
                    frontBackgroundImageURL: null,
                  })
                }
              />

              <BaseControl
                label={__("Background Size")}
                id="eb-flipbox-front-background-size">
                <ButtonGroup id="eb-flipbox-front-background-size">
                  {BACKGROUND_SIZE.map(item => (
                    <Button
                      isLarge
                      isPrimary={frontBackgroundSize === item.value}
                      isDefault={frontBackgroundSize !== item.value}
                      onClick={() =>
                        setAttributes({ frontBackgroundSize: item.value })
                      }>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>
            </React.Fragment>
          )}

          <RangeControl
            label={__("Front Background Opacity")}
            value={frontBackgroundOpacity}
            onChange={newValue =>
              setAttributes({ frontBackgroundOpacity: newValue })
            }
            min={0}
            max={10}
          />

          <PanelColorSettings
            title={__("Front Title Color")}
            colorSettings={[
              {
                value: frontTitleColor,
                onChange: newColor =>
                  setAttributes({
                    frontTitleColor: newColor,
                  }),
                label: __("Front Title Color"),
              },
            ]}
          />

          <PanelColorSettings
            title={__("Front Content Color")}
            colorSettings={[
              {
                value: frontContentColor,
                onChange: newColor =>
                  setAttributes({
                    frontContentColor: newColor,
                  }),
                label: __("Front Content Color"),
              },
            ]}
          />

          <BaseControl
            label={__("Back Background Type")}
            id="eb-flipbox-back-background-type">
            <ButtonGroup id="eb-flipbox-back-background-type">
              {BACKGROUND_TYPE.map(item => (
                <Button
                  isLarge
                  isPrimary={backBackgroundType === item.value}
                  isDefault={backBackgroundType !== item.value}
                  onClick={() =>
                    setAttributes({ backBackgroundType: item.value })
                  }>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {backBackgroundType === "fill" && (
            <PanelColorSettings
              title={__("Back Background")}
              colorSettings={[
                {
                  value: backBackground,
                  onChange: newColor =>
                    setAttributes({
                      backBackground: newColor,
                    }),
                  label: __("Back Background"),
                },
              ]}
            />
          )}

          {backBackgroundType === "gradient" && (
            <GradientColorControl
              onChange={newValue =>
                setAttributes({ backBackgroundGradient: newValue })
              }
            />
          )}

          {backBackgroundType === "image" && (
            <MediaUpload
              onSelect={media => {
                setAttributes({
                  backBackgroundImageID: media.id,
                  backBackgroundImageURL: media.url,
                });
              }}
              type="image"
              value={backBackgroundImageID}
              render={({ open }) =>
                !backBackgroundImageID && (
                  <Button isDefault onClick={open}>
                    Upload Image
                  </Button>
                )
              }
            />
          )}

          {backBackgroundImageID && (
            <React.Fragment>
              <ImageAvater
                imageUrl={backBackgroundImageURL}
                onDeleteImage={() =>
                  setAttributes({
                    backBackgroundImageID: null,
                    backBackgroundImageURL: null,
                  })
                }
              />

              <BaseControl
                label={__("Background Size")}
                id="eb-flipbox-back-background-size">
                <ButtonGroup id="eb-flipbox-back-background-size">
                  {BACKGROUND_SIZE.map(item => (
                    <Button
                      isLarge
                      isPrimary={backBackgroundSize === item.value}
                      isDefault={backBackgroundSize !== item.value}
                      onClick={() =>
                        setAttributes({ backBackgroundSize: item.value })
                      }>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>
            </React.Fragment>
          )}

          <RangeControl
            label={__("Back Background Opacity")}
            value={backBackgroundOpacity}
            onChange={newValue =>
              setAttributes({ backBackgroundOpacity: newValue })
            }
            min={0}
            max={10}
          />

          <PanelColorSettings
            title={__("Back Title Color")}
            colorSettings={[
              {
                value: backTitleColor,
                onChange: newColor =>
                  setAttributes({
                    backTitleColor: newColor,
                  }),
                label: __("Back Title Color"),
              },
            ]}
          />
          <PanelColorSettings
            title={__("Back Content Color")}
            colorSettings={[
              {
                value: backContentColor,
                onChange: newColor =>
                  setAttributes({
                    backContentColor: newColor,
                  }),
                label: __("Back Content Color"),
              },
            ]}
          />

          <ToggleControl
            label={__("Display Border")}
            checked={displayBorder}
            onChange={() => setAttributes({ displayBorder: !displayBorder })}
          />

          {displayBorder && (
            <React.Fragment>
              <SelectControl
                label={__("Border Style")}
                value={borderStyle}
                options={BORDER_STYLES}
                onChange={newStyle => setAttributes({ borderStyle: newStyle })}
              />

              <PanelColorSettings
                title={__("Border")}
                colorSettings={[
                  {
                    value: borderColor,
                    onChange: newColor =>
                      setAttributes({
                        borderColor: newColor,
                      }),
                    label: __("Border"),
                  },
                ]}
              />

              <RangeControl
                label={__("Border Width")}
                value={borderWidth}
                onChange={newSize => setAttributes({ borderWidth: newSize })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Border Radius")}
                value={borderRadius}
                onChange={newSize => setAttributes({ borderRadius: newSize })}
                min={0}
                max={50}
              />
            </React.Fragment>
          )}

          <ToggleControl
            label={__("Display Shadow")}
            checked={displayShadow}
            onChange={() => setAttributes({ displayShadow: !displayShadow })}
          />

          {displayShadow && (
            <React.Fragment>
              <PanelColorSettings
                title={__("Shadow Color")}
                colorSettings={[
                  {
                    value: boxShadowColor,
                    onChange: newColor =>
                      setAttributes({
                        boxShadowColor: newColor,
                      }),
                    label: __("Box Shadow Color"),
                  },
                ]}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={shadowVOffset}
                onChange={newValue =>
                  setAttributes({ shadowVOffset: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Horizontal Offset")}
                value={shadowHOffset}
                onChange={newValue =>
                  setAttributes({ shadowHOffset: newValue })
                }
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Blur")}
                value={shadowBlur}
                onChange={newValue => setAttributes({ shadowBlur: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Spread")}
                value={shadowSpread}
                onChange={newValue => setAttributes({ shadowSpread: newValue })}
                min={0}
                max={100}
              />
            </React.Fragment>
          )}
        </PanelBody>

        <PanelBody title={__("Link")} initialOpen={false}>
          <ToggleControl
            label={__("Add Link")}
            checked={addLink}
            onChange={() => setAttributes({ addLink: !addLink })}
          />

          {addLink && (
            <React.Fragment>
              <TextControl
                label={__("Link")}
                value={link}
                placeholder="https://your-link.com"
                onChange={newLink => setAttributes({ link: newLink })}
              />

              <BaseControl label={__("Link Type")} id="eb-flipbox-link-type">
                <ButtonGroup id="eb-flipbox-link-type">
                  {LINK_TYPE.map(item => (
                    <Button
                      isLarge
                      isPrimary={linkType === item.value}
                      isDefault={linkType !== item.value}
                      onClick={() => setAttributes({ linkType: item.value })}>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>

              {linkType === "button" && (
                <React.Fragment>
                  <SelectControl
                    label={__("Button Style")}
                    value={buttonStyle}
                    options={BUTTON_STYLES}
                    onChange={newStyle => handleButtonStyle(newStyle)}
                  />

                  {buttonStyle === "custom" && (
                    <React.Fragment>
                      <RangeControl
                        label={__("Button Size")}
                        value={buttonSize}
                        onChange={newSize =>
                          setAttributes({ buttonSize: newSize })
                        }
                        min={20}
                        max={100}
                      />
                      <PanelColorSettings
                        title={__("Button Background")}
                        colorSettings={[
                          {
                            value: buttonBackground,
                            onChange: newColor =>
                              setAttributes({
                                buttonBackground: newColor,
                              }),
                            label: __("Button Background"),
                          },
                        ]}
                      />

                      <PanelColorSettings
                        title={__("Button Color")}
                        colorSettings={[
                          {
                            value: buttonColor,
                            onChange: newColor =>
                              setAttributes({
                                buttonColor: newColor,
                              }),
                            label: __("Button Color"),
                          },
                        ]}
                      />

                      <DimentionControl
                        label={__("Padding")}
                        onChange={({ top, right, bottom, left }) =>
                          setAttributes({
                            buttonPaddingTop: top,
                            buttonPaddingRight: right,
                            buttonPaddingBottom: bottom,
                            buttonPaddinLeft: left,
                          })
                        }
                      />

                      <PanelBody
                        title={__("Button Border Style")}
                        initialOpen={false}>
                        <RangeControl
                          label={__("Border Size")}
                          value={buttonBorderSize}
                          onChange={newSize =>
                            setAttributes({ buttonBorderSize: newSize })
                          }
                          min={0}
                          max={10}
                        />

                        <RangeControl
                          label={__("Border Radius")}
                          value={buttonBorderRadius}
                          onChange={newSize =>
                            setAttributes({ buttonBorderRadius: newSize })
                          }
                          min={0}
                          max={50}
                        />

                        <SelectControl
                          label={__("Border Type")}
                          value={buttonBorderType}
                          options={BORDER_STYLES}
                          onChange={newType =>
                            setAttributes({ buttonBorderType: newType })
                          }
                        />

                        <PanelColorSettings
                          title={__("Border Color")}
                          colorSettings={[
                            {
                              value: buttonBorderColor,
                              onChange: newColor =>
                                setAttributes({
                                  buttonBorderColor: newColor,
                                }),
                              label: __("Button Border Color"),
                            },
                          ]}
                        />
                      </PanelBody>

                      <PanelBody
                        title={__("Button Shadow Style")}
                        initialOpen={false}>
                        <PanelColorSettings
                          title={__("Shadow Color")}
                          colorSettings={[
                            {
                              value: btnShadowColor,
                              onChange: newColor =>
                                setAttributes({
                                  btnShadowColor: newColor,
                                }),
                              label: __("Button Shadow Color"),
                            },
                          ]}
                        />

                        <RangeControl
                          label={__("Vertical Offset")}
                          value={btnShadowVOffset}
                          onChange={newValue =>
                            setAttributes({ btnShadowVOffset: newValue })
                          }
                          min={0}
                          max={30}
                        />

                        <RangeControl
                          label={__("Horizontal Offset")}
                          value={btnShadowHOffset}
                          onChange={newValue =>
                            setAttributes({ btnShadowHOffset: newValue })
                          }
                          min={0}
                          max={30}
                        />

                        <RangeControl
                          label={__("Blur")}
                          value={btnShadowBlur}
                          onChange={newValue =>
                            setAttributes({ btnShadowBlur: newValue })
                          }
                          min={0}
                          max={30}
                        />

                        <RangeControl
                          label={__("Spread")}
                          value={btnShadowSpread}
                          onChange={newValue =>
                            setAttributes({ btnShadowSpread: newValue })
                          }
                          min={0}
                          max={30}
                        />
                      </PanelBody>
                    </React.Fragment>
                  )}

                  <TextControl
                    label={__("Button Text")}
                    value={buttonText}
                    onChange={newText => setAttributes({ buttonText: newText })}
                  />

                  <BaseControl
                    label={__("Select Icon")}
                    id="eb-flipbox-link-icon"
                    help="Add icon with button (optional)">
                    <SelectWithIcon
                      id="eb-flipbox-link-icon"
                      iconList={iconList}
                      selectedIcon={buttonIcon}
                      onSelectIcon={newIcon =>
                        setAttributes({ buttonIcon: newIcon })
                      }
                    />
                  </BaseControl>

                  {buttonIcon && (
                    <React.Fragment>
                      <BaseControl
                        label={__("Selected Icon")}
                        id="eb-flipbox-button-icon">
                        <StaticIcon icon={buttonIcon} />
                      </BaseControl>

                      <BaseControl
                        label={__("Icon Position")}
                        id="eb-flipbox-icon-pos">
                        <ButtonGroup id="eb-flipbox-icon-pos">
                          {ICON_POSITIONS.map(item => (
                            <Button
                              style={{ zIndex: 0 }} // ? Add this style to fix icon list and primary button issue
                              isLarge
                              isDefault={buttonIconPos !== item.value}
                              isPrimary={buttonIconPos === item.value}
                              onClick={() =>
                                setAttributes({ buttonIconPos: item.value })
                              }>
                              {item.label}
                            </Button>
                          ))}
                        </ButtonGroup>
                      </BaseControl>
                    </React.Fragment>
                  )}
                </React.Fragment>
              )}
            </React.Fragment>
          )}
        </PanelBody>
      </InspectorControls>
    ),

    // Edit view here
    <div
      className="flip-container"
      onMouseEnter={() => setAttributes({ isHover: true })}
      onMouseLeave={() => setAttributes({ isHover: false })}
      style={flipContainerStyle}>
      <div className="flipper" style={flipperStyle}>
        <FlipboxWrapper className="front" style={frontStyle}>
          <FlipboxContent
            selectedSide={selectedSide}
            iconOrImage={frontIconOrImage}
            imageUrl={frontImageUrl}
            imageStyle={frontImageStyle}
            icon={frontIcon}
            iconStyle={frontIconStyle}
            linkType={linkType}
            title={frontTitle}
            titleStyle={frontTitleStyle}
            content={frontContent}
            contentStyle={frontContentStyle}
          />
        </FlipboxWrapper>
        {linkType === "box" && link ? (
          <a href={link}>
            <FlipboxWrapper className="back" style={backStyle}>
              <FlipboxContent
                selectedSide={selectedSide}
                iconOrImage={backIconOrImage}
                imageUrl={backImageUrl}
                imageStyle={backImageStyle}
                icon={backIcon}
                iconStyle={backIconStyle}
                linkType={linkType}
                title={backTitle}
                titleStyle={backTitleStyle}
                content={backContent}
                contentStyle={backContentStyle}
              />
            </FlipboxWrapper>
          </a>
        ) : (
          <FlipboxWrapper className="back" style={backStyle}>
            <FlipboxContent
              selectedSide={selectedSide}
              iconOrImage={backIconOrImage}
              imageUrl={backImageUrl}
              imageStyle={backImageStyle}
              icon={backIcon}
              iconStyle={backIconStyle}
              linkType={linkType}
              title={backTitle}
              titleStyle={backTitleStyle}
              content={backContent}
              contentStyle={backContentStyle}
            />
            {linkType === "button" && (
              <FlipboxButton
                link={link}
                classNames={buttonClasses}
                style={backButtonStyle}
                buttonText={buttonText}
                buttonIcon={buttonIcon}
                buttonIconPos={buttonIconPos}
              />
            )}
          </FlipboxWrapper>
        )}
      </div>
    </div>,
  ];
};

export const save = ({ attributes }) => {
  const {
    boxHeight,
    boxWidth,
    flipType,
    selectedSide,
    frontBackground,
    frontIconOrImage,
    frontImageUrl,
    frontImageSize,
    frontIcon,
    frontTitle,
    frontContent,
    backBackground,
    backIconOrImage,
    backImageUrl,
    backImageSize,
    backIcon,
    backTitle,
    backContent,
    borderStyle,
    borderColor,
    borderWidth,
    borderRadius,
    link,
    linkType,
    buttonText,
    buttonIcon,
    buttonIconPos,
    frontTitleColor,
    frontContentColor,
    backTitleColor,
    backContentColor,
    frontImageRadius,
    backImageRadius,
    frontIconSize,
    backIconSize,
    frontIconColor,
    backIconColor,
    displayShadow,
    boxShadowColor,
    shadowVOffset,
    shadowHOffset,
    shadowSpread,
    shadowBlur,
    buttonStyle,
    buttonClasses,
    buttonBackground,
    buttonColor,
    buttonSize,
    buttonBorderSize,
    buttonBorderColor,
    buttonBorderType,
    buttonBorderRadius,
    buttonPaddingTop,
    buttonPaddingRight,
    buttonPaddingBottom,
    buttonPaddingLeft,
    btnShadowColor,
    btnShadowVOffset,
    btnShadowHOffset,
    btnShadowBlur,
    btnShadowSpread,
    frontIconBackground,
    frontIconPadding,
    frontIconBorderRadius,
    frontIconTopMargin,
    frontIconBorderSize,
    frontIconBorderType,
    frontIconBorderColor,
    displayFrontIconBorder,
    backIconBackground,
    backIconPadding,
    backIconBorderRadius,
    backIconTopMargin,
    backIconBorderSize,
    backIconBorderType,
    backIconBorderColor,
    displayBackIconBorder,
    frontBackgroundType,
    frontBackgroundGradient,
    backBackgroundType,
    backBackgroundGradient,
    transitionSpeed,
    frontBackgroundImageURL,
    frontBackgroundSize,
    backBackgroundImageURL,
    backBackgroundSize,
  } = attributes;

  const flipContainerStyle = {
    height: boxHeight,
    width: boxWidth,
  };

  const flipperStyle = {
    transition: `${transitionSpeed / 10}s`,
  };

  const frontStyle = {
    height: boxHeight,
    width: boxWidth,
    backgroundImage:
      (frontBackgroundType === "gradient" && frontBackgroundGradient) ||
      (frontBackgroundType === "image" &&
        frontBackgroundImageURL &&
        `url(${frontBackgroundImageURL})`) ||
      "none",
    backgroundSize: frontBackgroundSize,
    backgroundColor:
      frontBackgroundType === "fill" ? frontBackground : "transparent",
    borderStyle: borderStyle,
    borderColor: borderColor,
    borderWidth: `${borderWidth}px`,
    borderRadius: `${borderRadius}%`,
    boxShadow: displayShadow
      ? `${shadowVOffset}px ${shadowHOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
      : "none",
  };

  const frontIconStyle = {
    fontSize: `${frontIconSize}px`,
    color: frontIconColor,
    borderRadius: `${frontIconBorderRadius}%`,
    background: frontIconBackground,
    padding: `${frontIconPadding}px`,
    marginTop: frontIconTopMargin,
    border: displayFrontIconBorder
      ? `${frontIconBorderSize}px ${frontIconBorderType} ${frontIconBorderColor}`
      : "none",
  };

  const frontImageStyle = {
    height: `${frontImageSize}px`,
    width: `${frontImageSize}px`,
    borderRadius: `${frontImageRadius}%`,
  };

  const frontTitleStyle = {
    color: frontTitleColor,
  };

  const frontContentStyle = {
    color: frontContentColor,
  };

  const backStyle = {
    height: boxHeight,
    width: boxWidth,
    backgroundImage:
      (backBackgroundType === "gradient" && backBackgroundGradient) ||
      (backBackgroundType === "image" &&
        backBackgroundImageURL &&
        `url(${backBackgroundImageURL})`) ||
      "none",
    backgroundSize: backBackgroundSize,
    backgroundColor:
      backBackgroundType === "fill" ? backBackground : "transparent",
    borderStyle: borderStyle,
    borderColor: borderColor,
    borderWidth: `${borderWidth}px`,
    borderRadius: `${borderRadius}%`,
    transform:
      (flipType === "flip-up" && "rotateX(180deg)") ||
      (flipType === "flip-bottom" && "rotateX(-180deg)"),
    boxShadow: displayShadow
      ? `${shadowVOffset}px ${shadowHOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
      : "none",
  };

  const backImageStyle = {
    height: `${backImageSize}px`,
    width: `${backImageSize}px`,
    borderRadius: `${backImageRadius}%`,
  };

  const backIconStyle = {
    fontSize: `${backIconSize}px`,
    color: backIconColor,
    borderRadius: `${backIconBorderRadius}%`,
    background: backIconBackground,
    padding: `${backIconPadding}px`,
    marginTop: backIconTopMargin,
    border: displayBackIconBorder
      ? `${backIconBorderSize}px ${backIconBorderType} ${backIconBorderColor}`
      : "none",
  };

  const backTitleStyle = {
    color: backTitleColor,
  };

  const backContentStyle = {
    color: backContentColor,
  };

  const backButtonStyle =
    buttonStyle === "custom"
      ? {
          background: buttonBackground,
          color: buttonColor,
          width: `${buttonSize}%`,
          border: `${buttonBorderSize}px ${buttonBorderType} ${buttonBorderColor}`,
          borderRadius: `${buttonBorderRadius}%`,
          padding: `${buttonPaddingTop}px ${buttonPaddingRight}px ${buttonPaddingBottom}px ${buttonPaddingLeft}px`,
          boxShadow: `${btnShadowVOffset}px ${btnShadowHOffset}px ${btnShadowBlur}px ${btnShadowSpread}px ${btnShadowColor}`,
        }
      : {};

  return (
    <div
      className="flip-container"
      style={flipContainerStyle}
      data-flip-type={flipType}>
      <div className={`flipper ${flipType}`} style={flipperStyle}>
        <FlipboxWrapper className="front" style={frontStyle}>
          <FlipboxContent
            selectedSide={selectedSide}
            iconOrImage={frontIconOrImage}
            imageUrl={frontImageUrl}
            imageStyle={frontImageStyle}
            icon={frontIcon}
            iconStyle={frontIconStyle}
            linkType={linkType}
            title={frontTitle}
            titleStyle={frontTitleStyle}
            content={frontContent}
            contentStyle={frontContentStyle}
          />
        </FlipboxWrapper>

        {linkType === "box" && link ? (
          <a href={link}>
            <FlipboxWrapper className="back" style={backStyle}>
              <FlipboxContent
                selectedSide={selectedSide}
                iconOrImage={backIconOrImage}
                imageUrl={backImageUrl}
                imageStyle={backImageStyle}
                icon={backIcon}
                iconStyle={backIconStyle}
                linkType={linkType}
                title={backTitle}
                titleStyle={backTitleStyle}
                content={backContent}
                contentStyle={backContentStyle}
              />
            </FlipboxWrapper>
          </a>
        ) : (
          <FlipboxWrapper className="back" style={backStyle}>
            <FlipboxContent
              selectedSide={selectedSide}
              iconOrImage={backIconOrImage}
              imageUrl={backImageUrl}
              imageStyle={backImageStyle}
              icon={backIcon}
              iconStyle={backIconStyle}
              title={backTitle}
              titleStyle={backTitleStyle}
              content={backContent}
              contentStyle={backContentStyle}
              linkType={linkType}
            />
            {linkType === "button" && (
              <FlipboxButton
                classNames={buttonClasses}
                style={backButtonStyle}
                link={link}
                buttonText={buttonText}
                buttonIcon={buttonIcon}
                buttonIconPos={buttonIconPos}
              />
            )}
          </FlipboxWrapper>
        )}
      </div>
    </div>
  );
};

registerBlockType("essential-blocks/block-flipbox", {
  title: __("Flipbox"),
  icon: FlipboxIcon,
  category: "essential-blocks",
  attributes: ATTRIBUTES,
  edit: edit,
  save: save,
});
