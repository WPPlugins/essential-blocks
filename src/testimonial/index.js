/**
 * Internal dependencies
 */
import ImageAvater from "../util/image-avatar/ImageAvater";
import { TestimonialIcon } from "../util/icons";
import {
  COLUMN_NUMBERS,
  DESC_POSITIONS,
  TEXT_ALIGN,
  ALIGN_ITEMS,
  IMG_POSITIONS,
} from "./constants";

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
  MediaUpload,
  RichText,
  PanelColorSettings,
} = wp.editor;
const {
  PanelBody,
  ToggleControl,
  RangeControl,
  Button,
  BaseControl,
  ButtonGroup,
  IconButton,
} = wp.components;

export const edit = ({ isSelected, attributes, setAttributes }) => {
  const {
    fontSize,
    columns,
    showAvatar,
    avatarInline,
    avatarPosition,
    avatarAlign,
    borderRadius,
    avatarOrder,
    imageId,
    imageIdTwo,
    imageIdThree,
    imageUrl,
    imageUrlTwo,
    imageUrlThree,
    userName,
    userNameTwo,
    userNameThree,
    companyName,
    companyNameTwo,
    companyNameThree,
    description,
    descriptionTwo,
    descriptionThree,
    userInfoAlign,
    textAlign,
    userInfoPos,
    imagePosition,
    userInfoColor,
    descriptionColor,
    quoteColor,
    userNameFontSize,
    companyFontSize,
    descriptionFontSize,
    quoteSize,
  } = attributes;

  const avatarContainerStyle = {
    order: avatarOrder,
    justifyContent: avatarPosition,
    alignItems: avatarAlign,
    fontSize: `${fontSize}px`,
    flexDirection: avatarInline ? "row" : "column",
  };

  const imageContainerStyle = {
    order: imagePosition,
  };

  const userInfoStyle = {
    textAlign: textAlign,
    justifyContent: userInfoPos,
    alignSelf: userInfoAlign,
    color: userInfoColor,
  };

  const userNameStyle = {
    fontSize: `${userNameFontSize}px`,
  };

  const companyNameStyle = {
    fontSize: `${companyFontSize}px`,
  };

  const descriptionStyle = {
    fontSize: `${descriptionFontSize}px`,
    color: descriptionColor,
  };

  const quoteStyle = {
    color: quoteColor,
    fontSize: quoteSize,
  };

  const renderImage = (imageUrl, borderRadius) => (
    <div
      className="eb-avatar-style"
      style={{
        backgroundImage: `url(${imageUrl})`,
        borderRadius: `${borderRadius}%`,
      }}
    />
  );

  return [
    isSelected && (
      <InspectorControls key="controls">
        <PanelBody>
          <BaseControl id="eb-testimonial-columns" label={__("Columns")}>
            <ButtonGroup id="eb-testimonial-columns">
              {COLUMN_NUMBERS.map(item => (
                <Button
                  isLarge
                  isDefault={columns !== item.value}
                  isPrimary={columns === item.value}
                  onClick={() => setAttributes({ columns: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <BaseControl
            id="eb-testimonial-desc-pos"
            label={__("Description Position")}>
            <ButtonGroup id="eb-testimonial-desc-pos">
              {DESC_POSITIONS.map(item => (
                <Button
                  isLarge
                  isDefault={avatarOrder !== item.value}
                  isPrimary={avatarOrder === item.value}
                  onClick={() => setAttributes({ avatarOrder: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <RangeControl
            label={__("User Name Font Size")}
            value={userNameFontSize}
            onChange={newSize => setAttributes({ userNameFontSize: newSize })}
            min={8}
            max={64}
          />

          <RangeControl
            label={__("Company Name Font Size")}
            value={companyFontSize}
            onChange={newSize => setAttributes({ companyFontSize: newSize })}
            min={8}
            max={64}
          />

          <RangeControl
            label={__("Description Font Size")}
            value={descriptionFontSize}
            onChange={newSize =>
              setAttributes({ descriptionFontSize: newSize })
            }
            min={8}
            max={64}
          />

          <RangeControl
            label={__("Quote Size")}
            value={quoteSize}
            onChange={newSize => setAttributes({ quoteSize: newSize })}
            min={8}
            max={64}
          />

          {avatarInline && (
            <BaseControl
              id="eb-testimonial-avatar-position"
              label={__("User Information Position")}>
              <ButtonGroup id="eb-testimonial-avatar-position">
                {ALIGN_ITEMS.map(item => (
                  <Button
                    isLarge
                    isDefault={avatarPosition !== item.value}
                    isPrimary={avatarPosition === item.value}
                    onClick={() =>
                      setAttributes({ avatarPosition: item.value })
                    }>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>
          )}

          {!avatarInline &&
            showAvatar && (
              <BaseControl
                id="eb-testimonial-avatar-align"
                label={__("User Information Position")}>
                <ButtonGroup id="eb-testimonial-avatar-position">
                  {ALIGN_ITEMS.map(item => (
                    <Button
                      isLarge
                      isDefault={avatarAlign !== item.value}
                      isPrimary={avatarAlign === item.value}
                      onClick={() =>
                        setAttributes({ avatarAlign: item.value })
                      }>
                      {item.label}
                    </Button>
                  ))}
                </ButtonGroup>
              </BaseControl>
            )}
        </PanelBody>

        <PanelBody title={__("Testimonial Image")} initialOpen={false}>
          <ToggleControl
            label="Display  Avatar"
            checked={showAvatar}
            onChange={() => setAttributes({ showAvatar: !showAvatar })}
          />
          {showAvatar && (
            <BaseControl
              id="eb-testimonial-image-pos"
              label={__("Image Position")}>
              <ButtonGroup id="eb-testimonial-image-pos">
                {IMG_POSITIONS.map(item => (
                  <Button
                    isLarge
                    isDefault={imagePosition !== item.value}
                    isPrimary={imagePosition === item.value}
                    onClick={() =>
                      setAttributes({ imagePosition: item.value })
                    }>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>
          )}

          {showAvatar && (
            <ToggleControl
              label={__("Avatar Inline")}
              checked={avatarInline}
              onChange={() => setAttributes({ avatarInline: !avatarInline })}
            />
          )}

          {showAvatar &&
            (imageUrl || imageUrlTwo || imageUrlThree) && (
              <PanelBody title={__("Image Setting")}>
                {imageUrl && (
                  <ImageAvater
                    imageUrl={imageUrl}
                    onDeleteImage={() => setAttributes({ imageUrl: null })}
                  />
                )}

                {columns > 1 &&
                  imageUrlTwo && (
                    <ImageAvater
                      imageUrl={imageUrlTwo}
                      onDeleteImage={() => setAttributes({ imageUrlTwo: null })}
                    />
                  )}

                {columns > 2 &&
                  imageUrlThree && (
                    <ImageAvater
                      imageUrl={imageUrlThree}
                      onDeleteImage={() =>
                        setAttributes({ imageUrlThree: null })
                      }
                    />
                  )}

                <ToggleControl
                  label={__("Round Avatar")}
                  checked={borderRadius === 50}
                  onChange={() =>
                    setAttributes({
                      borderRadius: borderRadius === 50 ? 0 : 50,
                    })
                  }
                />

                <RangeControl
                  label={__("Border Radius")}
                  value={borderRadius}
                  onChange={newValue =>
                    setAttributes({ borderRadius: newValue })
                  }
                  min={0}
                  max={50}
                />
              </PanelBody>
            )}
        </PanelBody>
        <PanelBody title={__("Testimonial Style")} initialOpen={false}>
          <BaseControl
            id="eb-testimonial-text-align"
            label={__("User Name Align")}>
            <ButtonGroup id="eb-testimonial-text-align">
              {TEXT_ALIGN.map(value => (
                <Button
                  isLarge
                  isDefault={textAlign !== value}
                  isPrimary={textAlign === value}
                  onClick={() => setAttributes({ textAlign: value })}>
                  {value}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <BaseControl
            id="eb-testimonial-info-align"
            label={__("User Information Align")}>
            <ButtonGroup id="eb-testimonial-info-align">
              {ALIGN_ITEMS.map(item => (
                <Button
                  isLarge
                  isDefault={userInfoAlign !== item.value}
                  isPrimary={userInfoAlign === item.value}
                  onClick={() => setAttributes({ userInfoAlign: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <PanelBody title={__("Colors")} initialOpen={false}>
            <PanelColorSettings
              title={__("User Information Color")}
              colorSettings={[
                {
                  value: userInfoColor,
                  onChange: newColor =>
                    setAttributes({ userInfoColor: newColor }),
                  label: __("User Info Color"),
                },
              ]}
            />

            <PanelColorSettings
              title={__("Description Color")}
              colorSettings={[
                {
                  value: descriptionColor,
                  onChange: newColor =>
                    setAttributes({ descriptionColor: newColor }),
                  label: __("Description Color"),
                },
              ]}
            />

            <PanelColorSettings
              title={__("Quote Color")}
              colorSettings={[
                {
                  value: quoteColor,
                  onChange: newColor => setAttributes({ quoteColor: newColor }),
                  label: __("Quote Color"),
                },
              ]}
            />
          </PanelBody>
        </PanelBody>
      </InspectorControls>
    ),

    // Edit view here
    <div className="eb-testimonial-wrapper">
      <div className="eb-testimonial-container">
        <div className="eb-avatar-container" style={avatarContainerStyle}>
          {showAvatar && (
            <div className="image-container" style={imageContainerStyle}>
              {imageUrl ? (
                renderImage(imageUrl, borderRadius)
              ) : (
                <MediaUpload
                  onSelect={media =>
                    setAttributes({ imageUrl: media.url, imageId: media.id })
                  }
                  type="image"
                  value={imageId}
                  render={({ open }) => (
                    <IconButton
                      className="eb-testimonial-image components-button"
                      label={__("Upload Image")}
                      icon="format-image"
                      onClick={open}
                    />
                  )}
                />
              )}
            </div>
          )}

          <div className="eb-userinfo-container" style={userInfoStyle}>
            <RichText
              tagName="p"
              className="eb-testimonial-username"
              value={userName}
              onChange={newName => setAttributes({ userName: newName })}
              style={userNameStyle}
            />

            <RichText
              tagName="p"
              className="eb-testimonial-company"
              value={companyName}
              onChange={newName => setAttributes({ companyName: newName })}
              style={companyNameStyle}
            />
          </div>
        </div>

        <div className="eb-description-container">
          <div
            className="fa fa-quote-left eb-testimonial-style"
            style={quoteStyle}
          />
          <RichText
            tagName="p"
            value={description}
            onChange={newText => setAttributes({ description: newText })}
            style={descriptionStyle}
          />
        </div>
      </div>

      {columns > 1 && (
        <div className="eb-testimonial-container">
          <div className="eb-avatar-container" style={avatarContainerStyle}>
            {showAvatar && (
              <div className="image-container" style={imageContainerStyle}>
                {imageUrlTwo ? (
                  renderImage(imageUrlTwo, borderRadius)
                ) : (
                  <MediaUpload
                    onSelect={media =>
                      setAttributes({
                        imageUrlTwo: media.url,
                        imageIdTwo: media.id,
                      })
                    }
                    type="image"
                    value={imageIdTwo}
                    render={({ open }) => (
                      <IconButton
                        className="eb-testimonial-image components-button"
                        label={__("Upload Image")}
                        icon="format-image"
                        onClick={open}
                      />
                    )}
                  />
                )}
              </div>
            )}

            <div className="eb-userinfo-container" style={userInfoStyle}>
              <RichText
                tagName="p"
                value={userNameTwo}
                onChange={newName => setAttributes({ userNameTwo: newName })}
                style={userNameStyle}
              />

              <RichText
                tagName="p"
                value={companyNameTwo}
                onChange={newName => setAttributes({ companyNameTwo: newName })}
                style={companyNameStyle}
              />
            </div>
          </div>

          <div className="eb-description-container">
            <div className="fa fa-quote-left eb-testimonial-style" />
            <RichText
              tagName="p"
              value={descriptionTwo}
              onChange={newText => setAttributes({ descriptionTwo: newText })}
              style={descriptionStyle}
            />
          </div>
        </div>
      )}

      {columns > 2 && (
        <div className="eb-testimonial-container">
          <div className="eb-avatar-container" style={avatarContainerStyle}>
            {showAvatar && (
              <div className="image-container" style={imageContainerStyle}>
                {imageUrlThree ? (
                  renderImage(imageUrlThree, borderRadius)
                ) : (
                  <MediaUpload
                    onSelect={media =>
                      setAttributes({
                        imageUrlThree: media.url,
                        imageIdThree: media.id,
                      })
                    }
                    type="image"
                    value={imageIdThree}
                    render={({ open }) => (
                      <IconButton
                        className="eb-testimonial-image components-button"
                        label={__("Upload Image")}
                        icon="format-image"
                        onClick={open}
                      />
                    )}
                  />
                )}
              </div>
            )}

            <div className="eb-userinfo-container" style={userInfoStyle}>
              <RichText
                tagName="p"
                value={userNameThree}
                onChange={newName => setAttributes({ userNameThree: newName })}
                style={userNameStyle}
              />

              <RichText
                tagName="p"
                value={companyNameThree}
                onChange={newName =>
                  setAttributes({ companyNameThree: newName })
                }
                style={companyNameStyle}
              />
            </div>
          </div>

          <div className="eb-description-container">
            <div className="fa fa-quote-left eb-testimonial-style" />
            <RichText
              tagName="p"
              value={descriptionThree}
              onChange={newText => setAttributes({ descriptionThree: newText })}
              style={descriptionStyle}
            />
          </div>
        </div>
      )}
    </div>,
  ];
};

export const save = ({ attributes }) => {
  const {
    fontSize,
    columns,
    avatarInline,
    avatarPosition,
    avatarAlign,
    borderRadius,
    avatarOrder,
    imageUrl,
    imageUrlTwo,
    imageUrlThree,
    userName,
    userNameTwo,
    userNameThree,
    companyName,
    companyNameTwo,
    companyNameThree,
    description,
    descriptionTwo,
    descriptionThree,
    userInfoAlign,
    textAlign,
    userInfoPos,
    imagePosition,
    userInfoColor,
    descriptionColor,
    quoteColor,
    userNameFontSize,
    companyFontSize,
    descriptionFontSize,
    quoteSize,
  } = attributes;

  const avatarContainerStyle = {
    order: avatarOrder,
    justifyContent: avatarPosition,
    alignItems: avatarAlign,
    fontSize: `${fontSize}px`,
    flexDirection: avatarInline ? "row" : "column",
  };

  const imageContainerStyle = {
    order: imagePosition,
  };

  const userInfoStyle = {
    textAlign: textAlign,
    justifyContent: userInfoPos,
    alignSelf: userInfoAlign,
    color: userInfoColor,
  };

  const userNameStyle = {
    fontSize: `${userNameFontSize}px`,
  };

  const companyNameStyle = {
    fontSize: `${companyFontSize}px`,
  };

  const descriptionStyle = {
    fontSize: `${descriptionFontSize}px`,
    color: descriptionColor,
  };

  const quoteStyle = {
    color: quoteColor,
    fontSize: quoteSize,
  };

  return (
    <div className="eb-testimonial-wrapper">
      <div className="eb-testimonial-container">
        <div
          className={`eb-avatar-container ${
            avatarInline ? "avatar-inline" : "avatar-basic"
          } `}
          style={avatarContainerStyle}>
          {imageUrl && (
            <div className="image-container" style={imageContainerStyle}>
              <div
                style={{
                  backgroundImage: `url(${imageUrl})`,
                  borderRadius: `${borderRadius}%`,
                }}
                className="eb-avatar-style"
              />
            </div>
          )}
          <div className="eb-userinfo-container" style={userInfoStyle}>
            {userName && (
              <RichText.Content
                tagName="p"
                className="username-one"
                value={userName}
                style={userNameStyle}
              />
            )}
            {companyName && (
              <RichText.Content
                tagName="p"
                className="company-one"
                value={companyName}
                style={companyNameStyle}
              />
            )}
          </div>
        </div>

        {description && (
          <div className="eb-description-container">
            <div
              className="fa fa-quote-left testiminial-style"
              style={quoteStyle}
            />
            <RichText.Content
              tagName="p"
              className="description-one"
              value={description}
              style={descriptionStyle}
            />
          </div>
        )}
      </div>

      {columns > 1 && (
        <div className="eb-testimonial-container">
          <div
            className={`eb-avatar-container ${
              avatarInline ? "avatar-inline" : "avatar-basic"
            } `}
            style={avatarContainerStyle}>
            {imageUrlTwo && (
              <div className="image-container" style={imageContainerStyle}>
                <div
                  style={{
                    backgroundImage: `url(${imageUrlTwo})`,
                    borderRadius: `${borderRadius}%`,
                  }}
                  className="eb-avatar-style"
                />
              </div>
            )}
            <div className="eb-userinfo-container" style={userInfoStyle}>
              {userNameTwo && (
                <RichText.Content
                  tagName="p"
                  className="username-two"
                  value={userNameTwo}
                  style={userNameStyle}
                />
              )}
              {companyNameTwo && (
                <RichText.Content
                  tagName="p"
                  className="company-two"
                  value={companyNameTwo}
                  style={companyNameStyle}
                />
              )}
            </div>
          </div>

          {descriptionTwo && (
            <div className="eb-description-container">
              <div
                className="fa fa-quote-left testiminial-style"
                style={quoteStyle}
              />
              <RichText.Content
                tagName="p"
                className="description-two"
                value={descriptionTwo}
                style={descriptionStyle}
              />
            </div>
          )}
        </div>
      )}

      {columns > 2 && (
        <div className="eb-testimonial-container">
          <div
            className={`eb-avatar-container ${
              avatarInline ? "avatar-inline" : "avatar-basic"
            } `}
            style={avatarContainerStyle}>
            {imageUrlThree && (
              <div className="image-container" style={imageContainerStyle}>
                <div
                  style={{
                    backgroundImage: `url(${imageUrlThree})`,
                    borderRadius: `${borderRadius}%`,
                  }}
                  className="eb-avatar-style"
                />
              </div>
            )}
            <div className="eb-userinfo-container" style={userInfoStyle}>
              {userNameThree && (
                <RichText.Content
                  tagName="p"
                  className="username-three"
                  value={userNameThree}
                  style={userNameStyle}
                />
              )}
              {companyNameThree && (
                <RichText.Content
                  tagName="p"
                  className="company-three"
                  value={companyNameThree}
                  style={companyNameStyle}
                />
              )}
            </div>
          </div>

          {descriptionThree && (
            <div className="eb-description-container">
              <div
                className="fa fa-quote-left testiminial-style"
                style={quoteStyle}
              />
              <RichText.Content
                tagName="p"
                className="description-three"
                value={descriptionThree}
                style={descriptionStyle}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

registerBlockType("gutenberg-essential/block-testimonial", {
  title: "Testimonial",
  icon: TestimonialIcon,
  category: "essential-blocks",
  attributes: {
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
  },
  edit: edit,
  save: save,
});
