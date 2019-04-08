/**
 * Internal dependencies
 */
import { SocialIcon } from "../util/icons";
import {
  ICON_LIST,
  ICON_SHAPE,
  BORDER_TYPES,
  HOVER_ANIMATION,
} from "./constants";
import SocialProfiles from "../util/social-profiles/SocialProfiles";
import RenderProfileIcons from "../util/social-profiles/render-profile-icons";
import GradientColorControl from "../util/gradient-color-controller";

/**
 * Import styles
 */
import "./style.scss";

/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;
const { InspectorControls, ColorPalette, PanelColorSettings } = wp.editor;
const {
  PanelBody,
  RangeControl,
  SelectControl,
  ToggleControl,
  BaseControl,
  Button,
  ButtonGroup,
} = wp.components;

export const edit = ({ attributes, isSelected, setAttributes }) => {
  const {
    profiles,
    iconSize,
    iconSpacing,
    iconAlign,
    iconColor,
    backgroundColor,
    borderRadius,
    customColor,
    iconShape,
    iconPadding,
    displayBorder,
    borderSize,
    borderType,
    borderColor,
    hoverAnimation,
    boxShadow,
    boxHOffset,
    boxVOffset,
    shadowBlur,
    shadowSpread,
    boxShadowColor,
    textShadow,
    textHOffset,
    textVOffset,
    shadowRadius,
    textShadowColor,
    profilesString,
  } = attributes;

  const profileStyles = {
    container: {
      fontSize: `${iconSize}px`,
      justifyContent: iconAlign,
    },
    iconWrapper: {
      display: "flex", // ? Add this line to fix hover.css icon displacement issue
      background: customColor ? backgroundColor : undefined,
      color: customColor ? iconColor : undefined,
      borderRadius: `${borderRadius}%`,
      marginRight: iconSpacing,
      padding: iconPadding,
      border: displayBorder
        ? `${borderSize}px  ${borderType} ${borderColor}`
        : "none",
      boxShadow: boxShadow
        ? `${boxHOffset}px  ${boxVOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
        : "none",
    },
    iconStyle: {
      fontStyle: "normal",
      textShadow: textShadow
        ? `${textHOffset}px ${textVOffset}px ${shadowRadius}px ${textShadowColor}`
        : "none",
    },
  };

  const onShapeChange = value => {
    switch (value) {
      case "rounded":
        setAttributes({ iconShape: value, borderRadius: 10 });
        break;

      case "circular":
        setAttributes({ iconShape: value, borderRadius: 50 });
        break;

      case "square":
        setAttributes({ iconShape: value, borderRadius: 0 });
        break;

      default:
        break;
    }
  };

  const generateProfileString = profiles => {
    // generate profile string from profile object to store in data-attribute
    // example: profiles= [ {icon: "facebook", link:"https://fb.com/test"} ]
    //       => profilesString = "facebook https://fb.com/test"
    let profilesString = "";
    profiles.map(profile => {
      profilesString = profilesString + `${profile.icon} ${profile.link},`;
    });

    // Remove last comma from string
    profilesString = profilesString.replace(/,\s*$/, "");

    return profilesString;
  };

  const onProfilesAdd = profiles => {
    let profilesString = generateProfileString(profiles);
    setAttributes({ profiles, profilesString });
  };

  const getProfile = item => {
    item = item.split(" ");
    let profile = {};
    profile.icon = item[0];
    profile.link = item[1] ? item[1] : "";

    return profile;
  };

  const getProfilesList = () => {
    let profiles = [];
    let profilesList = profilesString ? profilesString.split(",") : [];

    profilesList.length &&
      profilesList.map(item => profiles.push(getProfile(item)));

    return profiles;
  };

  return [
    isSelected && (
      <InspectorControls key="controls">
        <PanelBody title={__("Social Setting")}>
          <SocialProfiles
            iconList={ICON_LIST}
            profiles={getProfilesList()}
            onProfileAdd={profiles => onProfilesAdd(profiles)}
          />
        </PanelBody>

        <PanelBody title={__("Icon Setting")}>
          <BaseControl label={__("Icon Shape")}>
            <ButtonGroup>
              {ICON_SHAPE.map(item => (
                <Button
                  style={{ zIndex: 0 }} // ? Add this style to fix icon list and primary button issue
                  isLarge
                  isDefault={iconShape !== item.value}
                  isPrimary={iconShape === item.value}
                  onClick={() => onShapeChange(item.value)}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <SelectControl
            label={__("Alignment")}
            value={iconAlign}
            options={[
              { label: __("Start"), value: "flex-start" },
              { label: __("End"), value: "flex-end" },
              { label: __("Space between"), value: "space-between" },
              { label: __("Space around"), value: "space-around" },
            ]}
            onChange={newAlign => setAttributes({ iconAlign: newAlign })}
          />

          <RangeControl
            label={__("Size")}
            value={iconSize}
            onChange={newSize => setAttributes({ iconSize: newSize })}
            min={8}
            max={64}
          />

          <RangeControl
            label={__("Spacing")}
            value={iconSpacing}
            onChange={newSize => setAttributes({ iconSpacing: newSize })}
            min={8}
            max={64}
          />

          <RangeControl
            label={__("Border Radius")}
            value={borderRadius}
            onChange={newValue => setAttributes({ borderRadius: newValue })}
            min={0}
            max={50}
          />

          <RangeControl
            label={__("Padding")}
            value={iconPadding}
            onChange={newValue => setAttributes({ iconPadding: newValue })}
            min={0}
            max={100}
          />

          <ToggleControl
            label={__("Display Border")}
            checked={displayBorder}
            onChange={() => setAttributes({ displayBorder: !displayBorder })}
          />

          {displayBorder && (
            <RangeControl
              label={__("Border Size")}
              value={borderSize}
              onChange={newSize => setAttributes({ borderSize: newSize })}
              min={0}
              max={100}
            />
          )}

          {displayBorder && (
            <SelectControl
              label={__("Border Type")}
              value={borderType}
              options={BORDER_TYPES}
              onChange={newStyle => setAttributes({ borderType: newStyle })}
            />
          )}

          <ToggleControl
            label={__("Custom Colors")}
            checked={customColor}
            onChange={() => setAttributes({ customColor: !customColor })}
          />

          <ToggleControl
            label={__("Box Shadow")}
            checked={boxShadow}
            onChange={() => setAttributes({ boxShadow: !boxShadow })}
          />

          <ToggleControl
            label={__("Text Shadow")}
            checked={textShadow}
            onChange={() => setAttributes({ textShadow: !textShadow })}
          />

          {boxShadow && (
            <PanelBody title={__("Box Shadow")}>
              <RangeControl
                label={__("Horizontal Offset")}
                value={boxHOffset}
                onChange={newValue => setAttributes({ boxHOffset: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={boxVOffset}
                onChange={newValue => setAttributes({ boxVOffset: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Shadow Blur")}
                value={shadowBlur}
                onChange={newValue => setAttributes({ shadowBlur: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Shadow Spread")}
                value={shadowSpread}
                onChange={newValue => setAttributes({ shadowSpread: newValue })}
                min={0}
                max={100}
              />
            </PanelBody>
          )}

          {textShadow && (
            <PanelBody title={__("Text Shadow")}>
              <RangeControl
                label={__("Horizontal Offset")}
                value={textHOffset}
                onChange={newValue => setAttributes({ textHOffset: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Vertical Offset")}
                value={textVOffset}
                onChange={newValue => setAttributes({ textVOffset: newValue })}
                min={0}
                max={100}
              />

              <RangeControl
                label={__("Shadow Radius")}
                value={shadowRadius}
                onChange={newValue => setAttributes({ shadowRadius: newValue })}
                min={0}
                max={100}
              />
            </PanelBody>
          )}
        </PanelBody>

        {customColor && (
          <PanelBody title={__("Colors")}>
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

            <PanelColorSettings
              title={__("Background Color")}
              colorSettings={[
                {
                  value: backgroundColor,
                  onChange: newColor =>
                    setAttributes({ backgroundColor: newColor }),
                  label: __("Background Color"),
                },
              ]}
            />

            {displayBorder && (
              <PanelColorSettings
                title={__("Border Color")}
                colorSettings={[
                  {
                    value: borderColor,
                    onChange: newColor =>
                      setAttributes({ borderColor: newColor }),
                    label: __("Border Color"),
                  },
                ]}
              />
            )}

            {boxShadow && (
              <PanelColorSettings
                title={__("Box Shadow Color")}
                colorSettings={[
                  {
                    value: boxShadowColor,
                    onChange: newColor =>
                      setAttributes({ boxShadowColor: newColor }),
                    label: __("Box Shadow Color"),
                  },
                ]}
              />
            )}

            {textShadow && (
              <PanelColorSettings
                title={__("Text Shadow Color")}
                colorSettings={[
                  {
                    value: textShadowColor,
                    onChange: newColor =>
                      setAttributes({ textShadowColor: newColor }),
                    label: __("Text Shadow Color"),
                  },
                ]}
              />
            )}
          </PanelBody>
        )}

        <PanelBody title={__("Icon Hover")}>
          <SelectControl
            label={__("Hover Animation")}
            value={hoverAnimation}
            options={HOVER_ANIMATION}
            onChange={newValue => setAttributes({ hoverAnimation: newValue })}
          />
        </PanelBody>
      </InspectorControls>
    ),

    //Edit view Here
    //<div className="eb-social-container">
    //  {profiles.length > 0 ? (
    //    <RenderProfileIcons
    //      profiles={profiles}
    //      customColor={customColor}
    //      profileStyles={profileStyles}
    //      hoverAnimation={hoverAnimation}
    //    />
    //  ) : (
    //    <p>Add Icon</p>
    //  )}
    //</div>,
    <div className="eb-social-container">
      {profilesString ? (
        <RenderProfileIcons
          profiles={getProfilesList()}
          customColor={customColor}
          profileStyles={profileStyles}
          hoverAnimation={hoverAnimation}
        />
      ) : (
        <p>Add Icon</p>
      )}
    </div>,
  ];
};

export const save = ({ attributes }) => {
  const {
    profiles,
    iconSize,
    iconSpacing,
    iconAlign,
    iconColor,
    backgroundColor,
    borderRadius,
    customColor,
    iconPadding,
    displayBorder,
    borderSize,
    borderType,
    borderColor,
    hoverAnimation,
    boxShadow,
    boxHOffset,
    boxVOffset,
    shadowBlur,
    shadowSpread,
    boxShadowColor,
    textShadow,
    textHOffset,
    textVOffset,
    shadowRadius,
    textShadowColor,
    profilesString,
  } = attributes;

  const profileStyles = {
    container: {
      fontSize: `${iconSize}px`,
      justifyContent: iconAlign,
    },
    iconWrapper: {
      display: "flex", // ? Add this line to fix hover.css icon displacement issue
      background: customColor ? backgroundColor : undefined,
      color: customColor ? iconColor : undefined,
      borderRadius: `${borderRadius}%`,
      marginRight: iconSpacing,
      padding: iconPadding,
      border: displayBorder
        ? `${borderSize}px  ${borderType} ${borderColor}`
        : "none",
      boxShadow: boxShadow
        ? `${boxHOffset}px  ${boxVOffset}px ${shadowBlur}px ${shadowSpread}px ${boxShadowColor}`
        : "none",
    },
    iconStyle: {
      textShadow: textShadow
        ? `${textHOffset}px ${textVOffset}px ${shadowRadius}px ${textShadowColor}`
        : "none",
    },
  };

  return (
    <div
      className="eb-social-container"
      data-hover-animation={hoverAnimation}
      data-profiles={profilesString}>
      <RenderProfileIcons
        profiles={profiles}
        customColor={customColor}
        profileStyles={profileStyles}
        hoverAnimation={hoverAnimation}
      />
    </div>
  );
};

registerBlockType("gutenberg-essential/block-social", {
  title: __("Social"),
  icon: SocialIcon,
  category: "essential-blocks",
  attributes: {
    profiles: {
      type: "array",
      default: [],
    },
    iconSize: {
      type: "number",
      default: 32,
    },
    iconSpacing: {
      type: "number",
      default: 8,
    },
    iconAlign: {
      type: "string",
      default: "flex-start",
    },
    iconColor: {
      type: "string",
      default: "#0073aa",
    },
    borderRadius: {
      type: "number",
      default: 10,
    },
    backgroundColor: {
      type: "string",
    },
    customColor: {
      type: "boolean",
      default: false,
    },
    iconShape: {
      type: "string",
      default: "rounded",
    },
    iconPadding: {
      type: "number",
      default: 32,
    },
    displayBorder: {
      type: "boolean",
      default: false,
    },
    borderSize: {
      type: "number",
      default: 1,
    },
    borderType: {
      type: "string",
      default: "solid",
    },
    borderColor: {
      type: "string",
      default: "#000000",
    },
    hoverAnimation: {
      selector: ".eb-social-container",
      source: "attribute",
      attribute: "data-hover-animation",
      default: "",
    },
    boxShadow: {
      type: "boolean",
      default: false,
    },
    boxHOffset: {
      type: "number",
      default: 0,
    },
    boxVOffset: {
      type: "number",
      default: 0,
    },
    shadowBlur: {
      type: "number",
      default: 0,
    },
    shadowSpread: {
      type: "number",
      default: 0,
    },
    boxShadowColor: {
      type: "string",
      default: "#000000",
    },
    textShadow: {
      type: "boolean",
      default: false,
    },
    textHOffset: {
      type: "number",
      default: 0,
    },
    textVOffset: {
      type: "number",
      default: 0,
    },
    shadowRadius: {
      type: "number",
      default: 0,
    },
    textShadowColor: {
      type: "string",
      default: "#000000",
    },
    profilesString: {
      selector: ".eb-social-container",
      source: "attribute",
      attribute: "data-profiles",
      default: "",
    },
  },
  edit: edit,
  save: save,
});
