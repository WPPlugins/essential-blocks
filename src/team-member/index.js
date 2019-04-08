/**
 * Internal dependencies
 */
import { TeamMembersIcon } from "../util/icons";
import ImageAvatar from "../util/image-avatar/ImageAvater";
import SocialProfiles from "../util/social-profiles/SocialProfiles";
import RenderProfileIcons from "../util/social-profiles/render-profile-icons";
import {
  IMAGE_SHAPES,
  IMAGE_SIZES,
  COLUMN_NUMBERS,
  CONTACT_ALIGNS,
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
  PanelBody,
  SelectControl,
  Button,
  ToggleControl,
  RangeControl,
  BaseControl,
  ButtonGroup,
  IconButton,
} = wp.components;
const {
  InspectorControls,
  MediaUpload,
  RichText,
  PanelColorSettings,
} = wp.editor;

export const edit = ({ attributes, setAttributes, isSelected }) => {
  const {
    imageSize,
    imageUrl,
    secondImageUrl,
    thirdImageUrl,
    imageId,
    secondImageId,
    thirdImageId,
    imageHeight,
    imageWidth,
    customSize,
    memberName,
    secondMemberName,
    thirdMemberName,
    jobTitle,
    secondJobTitle,
    thirdJobTitle,
    jobDetails,
    secondJobDetails,
    thirdJobDetails,
    showIcons,
    contactAlign,
    borderRadius,
    nameColor,
    jobTitleColor,
    jobDetailsColor,
    nameFontSize,
    jobTitleFontSize,
    jobDetailsFontSize,
    columnNumber,
    socialIconSize,
    socialProfiles,
    socialProfilesTwo,
    socialProfilesThree,
    socialIconSpacing,
    socialIconColor,
  } = attributes;

  const imageStyle = {
    height: `${imageHeight}px`,
    width: `${imageWidth}px`,
    borderRadius: `${borderRadius}%`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const contactStyle = {
    textAlign: contactAlign,
  };

  const memberNameStyle = {
    color: nameColor,
    fontSize: `${nameFontSize}px`,
  };

  const jobTitleStyle = {
    color: jobTitleColor,
    fontSize: `${jobTitleFontSize}px`,
  };

  const jobDetailsStyle = {
    color: jobDetailsColor,
    fontSize: `${jobDetailsFontSize}px`,
  };

  const profileStyles = {
    container: {
      fontSize: `${socialIconSize}px`,
    },
    iconWrapper: {
      color: socialIconColor,
      paddingRight: `${socialIconSpacing}px`,
    },
  };

  const onSizeSelect = newSize => {
    switch (newSize) {
      case "thumbnail":
        setAttributes({
          imageWidth: "150",
          imageHeight: "150",
          customSize: false,
          imageSize: newSize,
        });
        break;

      case "small":
        setAttributes({
          imageWidth: "300",
          imageHeight: "300",
          customSize: false,
          imageSize: newSize,
        });
        break;

      case "medium":
        setAttributes({
          imageWidth: "600",
          imageHeight: "600",
          customSize: false,
          imageSize: newSize,
        });
        break;

      case "large":
        setAttributes({
          imageWidth: "800",
          imageHeight: "800",
          customSize: false,
          imageSize: newSize,
        });
        break;

      case "full":
        setAttributes({
          imageWidth: "800",
          imageHeight: "800",
          customSize: false,
          imageSize: newSize,
        });
        break;

      case "custom":
        setAttributes({
          customSize: true,
          imageSize: newSize,
        });
        break;
    }
  };

  const onSizeChange = (newWidth, newHeight) =>
    setAttributes({ imageWidth: newWidth, imageHeight: newHeight });

  const onDeleteImage = imageUrl => setAttributes({ [imageUrl]: null });

  const onProfileAdd = (profileNumber, profiles) => {
    setAttributes({ [profileNumber]: profiles });
  };

  return [
    isSelected && (
      <InspectorControls key="controls">
        <PanelBody title={__("Team Member Image")}>
          <BaseControl id="eb-team-member-column" label={__("Column Number")}>
            <ButtonGroup id="eb-team-member-column">
              {COLUMN_NUMBERS.map(item => (
                <Button
                  isLarge
                  isDefault={columnNumber !== item.value}
                  isPrimary={columnNumber === item.value}
                  onClick={() => setAttributes({ columnNumber: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          {imageUrl && (
            <ImageAvatar
              imageUrl={imageUrl}
              onDeleteImage={() => onDeleteImage("imageUrl")}
            />
          )}

          {columnNumber > 1 &&
            secondImageUrl && (
              <ImageAvatar
                imageUrl={secondImageUrl}
                onDeleteImage={() => onDeleteImage("secondImageUrl")}
              />
            )}

          {columnNumber > 2 &&
            thirdImageUrl && (
              <ImageAvatar
                imageUrl={thirdImageUrl}
                onDeleteImage={() => onDeleteImage("thirdImageUrl")}
              />
            )}

          {(imageUrl || secondImageUrl || thirdImageUrl) && (
            <SelectControl
              label={__("Image Size")}
              value={imageSize}
              options={IMAGE_SIZES}
              onChange={newSize => onSizeSelect(newSize)}
            />
          )}

          {customSize && (
            <RangeControl
              label={__("Image Height")}
              value={imageHeight}
              onChange={newSize => setAttributes({ imageHeight: newSize })}
              min={0}
              max={300}
            />
          )}

          {customSize && (
            <RangeControl
              label={__("Image Width")}
              value={imageWidth}
              onChange={newSize => setAttributes({ imageWidth: newSize })}
              min={0}
              max={580}
            />
          )}

          {(imageUrl || secondImageUrl || thirdImageUrl) && (
            <BaseControl
              id="eb-team-member-image-shape"
              label={__("Image Shape")}>
              <ButtonGroup id="eb-team-member-image-shape">
                {IMAGE_SHAPES.map(item => (
                  <Button
                    isLarge
                    isDefault={borderRadius !== item.value}
                    isPrimary={borderRadius === item.value}
                    onClick={() => setAttributes({ borderRadius: item.value })}>
                    {item.label}
                  </Button>
                ))}
              </ButtonGroup>
            </BaseControl>
          )}

          {(imageUrl || secondImageUrl || thirdImageUrl) && (
            <RangeControl
              label={__("Border Radius")}
              value={borderRadius}
              onChange={newValue => setAttributes({ borderRadius: newValue })}
              min={0}
              max={50}
            />
          )}
        </PanelBody>

        <PanelBody title={__("Colors")} initialOpen={false}>
          <PanelColorSettings
            title={__("Name Color")}
            colorSettings={[
              {
                value: nameColor,
                onChange: newColor => setAttributes({ nameColor: newColor }),
                label: __("Name Color"),
              },
            ]}
          />

          <PanelColorSettings
            title={__("Job Title Color")}
            colorSettings={[
              {
                value: jobTitleColor,
                onChange: newColor =>
                  setAttributes({ jobTitleColor: newColor }),
                label: __("Job Title Color"),
              },
            ]}
          />

          <PanelColorSettings
            title={__("Job Details Color")}
            colorSettings={[
              {
                value: jobDetailsColor,
                onChange: newColor =>
                  setAttributes({ jobDetailsColor: newColor }),
                label: __("Job Details Color"),
              },
            ]}
          />

          {showIcons && (
            <PanelColorSettings
              title={__("Social Icon Color")}
              colorSettings={[
                {
                  value: socialIconColor,
                  onChange: newColor =>
                    setAttributes({ socialIconColor: newColor }),
                  label: __("Social Icon Color"),
                },
              ]}
            />
          )}
        </PanelBody>

        <PanelBody title={__("Typography")} initialOpen={false}>
          <BaseControl id="eb-team-member-text-align" label={__("Text Align")}>
            <ButtonGroup id="eb-team-member-text-align">
              {CONTACT_ALIGNS.map(item => (
                <Button
                  isLarge
                  isDefault={contactAlign !== item.value}
                  isPrimary={contactAlign === item.value}
                  onClick={() => setAttributes({ contactAlign: item.value })}>
                  {item.label}
                </Button>
              ))}
            </ButtonGroup>
          </BaseControl>

          <RangeControl
            label={__("Member Name Font Size")}
            value={nameFontSize}
            onChange={newSize => setAttributes({ nameFontSize: newSize })}
          />

          <RangeControl
            label={__("Job Title")}
            value={jobTitleFontSize}
            onChange={newSize => setAttributes({ jobTitleFontSize: newSize })}
          />

          <RangeControl
            label={__("Job Details Font Size")}
            value={jobDetailsFontSize}
            onChange={newSize => setAttributes({ jobDetailsFontSize: newSize })}
          />
        </PanelBody>

        <PanelBody title={__("Social Profiles")} initialOpen={false}>
          <ToggleControl
            label={__("Display Social Profile")}
            checked={showIcons}
            onChange={() => setAttributes({ showIcons: !showIcons })}
          />

          {showIcons && (
            <PanelBody title={__("First Member")}>
              <SocialProfiles
                profiles={socialProfiles}
                onProfileAdd={profiles =>
                  onProfileAdd("socialProfiles", profiles)
                }
              />
            </PanelBody>
          )}
          {showIcons &&
            columnNumber > 1 && (
              <PanelBody title={__("Second Member")}>
                <SocialProfiles
                  profiles={socialProfilesTwo}
                  onProfileAdd={profiles =>
                    onProfileAdd("socialProfilesTwo", profiles)
                  }
                />
              </PanelBody>
            )}
          {showIcons &&
            columnNumber > 2 && (
              <PanelBody title={__("Third Member")}>
                <SocialProfiles
                  profiles={socialProfilesThree}
                  onProfileAdd={profiles =>
                    onProfileAdd("socialProfilesThree", profiles)
                  }
                />
              </PanelBody>
            )}
          {showIcons && (
            <RangeControl
              label={__("Size")}
              value={socialIconSize}
              onChange={newSize => setAttributes({ socialIconSize: newSize })}
              min={8}
              max={64}
            />
          )}
          {showIcons && (
            <RangeControl
              label={__("Spacing")}
              value={socialIconSpacing}
              onChange={newSize =>
                setAttributes({ socialIconSpacing: newSize })
              }
              min={8}
              max={64}
            />
          )}
        </PanelBody>
      </InspectorControls>
    ),

    // Edit view
    <div className="team-member-container">
      <div className="team-member-column">
        <MediaUpload
          onSelect={media =>
            setAttributes({ imageUrl: media.url, imageId: media.id })
          }
          type="image"
          value={imageId}
          render={({ open }) =>
            !imageUrl && (
              <IconButton
                className="eb-team-member-image components-button"
                label={__("Upload Image")}
                icon="format-image"
                onClick={open}
              />
            )
          }
        />
        {imageUrl && (
          <div style={{ ...imageStyle, backgroundImage: `url(${imageUrl})` }} />
        )}
        <div style={contactStyle}>
          <RichText
            tagName="h3"
            placeholder={__("Name")}
            value={memberName}
            onChange={newName => setAttributes({ memberName: newName })}
            style={memberNameStyle}
          />
          <RichText
            tagName="h4"
            placeholder={__("Job Title")}
            value={jobTitle}
            onChange={newTitle => setAttributes({ jobTitle: newTitle })}
            style={jobTitleStyle}
          />
          <RichText
            tagName="p"
            placeholder={__("Job Details")}
            value={jobDetails}
            onChange={newDetails => setAttributes({ jobDetails: newDetails })}
            style={jobDetailsStyle}
          />

          {showIcons && (
            <RenderProfileIcons
              profileStyles={profileStyles}
              profiles={socialProfiles}
            />
          )}
        </div>
      </div>

      {columnNumber > 1 && (
        <div className="team-member-column">
          <MediaUpload
            onSelect={media =>
              setAttributes({
                secondImageUrl: media.url,
                secondImageId: media.id,
              })
            }
            type="image"
            value={secondImageId}
            render={({ open }) =>
              !secondImageUrl && (
                <IconButton
                  className="eb-team-member-image components-button"
                  label={__("Upload Image")}
                  icon="format-image"
                  onClick={open}
                />
              )
            }
          />
          {secondImageUrl && (
            <div
              style={{
                ...imageStyle,
                backgroundImage: `url(${secondImageUrl})`,
              }}
            />
          )}
          <div style={contactStyle}>
            <RichText
              tagName="h3"
              placeholder={__("Name")}
              value={secondMemberName}
              onChange={newName => setAttributes({ secondMemberName: newName })}
              style={memberNameStyle}
            />
            <RichText
              tagName="h4"
              placeholder={__("Job Title")}
              value={secondJobTitle}
              onChange={newTitle => setAttributes({ secondJobTitle: newTitle })}
              style={jobTitleStyle}
            />
            <RichText
              tagName="p"
              placeholder={__("Job Details")}
              value={secondJobDetails}
              onChange={newDetails =>
                setAttributes({ secondJobDetails: newDetails })
              }
              style={jobDetailsStyle}
            />

            {showIcons && (
              <RenderProfileIcons
                profileStyles={profileStyles}
                profiles={socialProfilesTwo}
              />
            )}
          </div>
        </div>
      )}

      {columnNumber > 2 && (
        <div className="team-member-column">
          <MediaUpload
            onSelect={media =>
              setAttributes({
                thirdImageUrl: media.url,
                thirdImageId: media.id,
              })
            }
            type="image"
            value={thirdImageId}
            render={({ open }) =>
              !thirdImageUrl && (
                <IconButton
                  className="eb-team-member-image components-button"
                  label={__("Upload Image")}
                  icon="format-image"
                  onClick={open}
                />
              )
            }
          />
          {thirdImageUrl && (
            <div
              style={{
                ...imageStyle,
                backgroundImage: `url(${thirdImageUrl})`,
              }}
            />
          )}
          <div style={contactStyle}>
            <RichText
              tagName="h3"
              placeholder={__("Name")}
              value={thirdMemberName}
              onChange={newName => setAttributes({ thirdMemberName: newName })}
              style={memberNameStyle}
            />
            <RichText
              tagName="h4"
              placeholder={__("Job Title")}
              value={thirdJobTitle}
              onChange={newTitle => setAttributes({ thirdJobTitle: newTitle })}
              style={jobTitleStyle}
            />
            <RichText
              tagName="p"
              placeholder={__("Job Details")}
              value={thirdJobDetails}
              onChange={newDetails =>
                setAttributes({ thirdJobDetails: newDetails })
              }
              style={jobDetailsStyle}
            />

            {showIcons && (
              <RenderProfileIcons
                profileStyles={profileStyles}
                profiles={socialProfilesThree}
              />
            )}
          </div>
        </div>
      )}
    </div>,
  ];
};

export const save = ({ attributes }) => {
  const {
    imageUrl,
    secondImageUrl,
    thirdImageUrl,
    imageHeight,
    imageWidth,
    memberName,
    secondMemberName,
    thirdMemberName,
    jobTitle,
    secondJobTitle,
    thirdJobTitle,
    jobDetails,
    secondJobDetails,
    thirdJobDetails,
    contactAlign,
    nameColor,
    nameFontSize,
    jobTitleColor,
    jobTitleFontSize,
    jobDetailsColor,
    jobDetailsFontSize,
    columnNumber,
    borderRadius,
    socialIconSize,
    socialProfiles,
    socialProfilesTwo,
    socialProfilesThree,
    socialIconSpacing,
    socialIconColor,
  } = attributes;

  const imageStyle = {
    height: `${imageHeight}px`,
    width: `${imageWidth}px`,
    borderRadius: `${borderRadius}%`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const contactStyle = {
    textAlign: contactAlign,
  };

  const memberNameStyle = {
    color: nameColor,
    fontSize: nameFontSize,
  };

  const jobTitleStyle = {
    color: jobTitleColor,
    fontSize: jobTitleFontSize,
  };

  const jobDetailsStyle = {
    color: jobDetailsColor,
    fontSize: jobDetailsFontSize,
  };

  const profileStyles = {
    container: {
      fontSize: `${socialIconSize}px`,
    },
    iconWrapper: {
      color: socialIconColor,
      paddingRight: `${socialIconSpacing}px`,
    },
  };

  return (
    <div className="team-member-container">
      <div className="team-member-column">
        {imageUrl && (
          <div style={{ ...imageStyle, backgroundImage: `url(${imageUrl})` }} />
        )}
        <div style={contactStyle}>
          {memberName && (
            <RichText.Content
              tagName="h3"
              className="member-name-one"
              value={memberName}
              style={memberNameStyle}
            />
          )}
          {jobTitle && (
            <RichText.Content
              tagName="h4"
              className="job-title-one"
              value={jobTitle}
              style={jobTitleStyle}
            />
          )}
          {jobDetails && (
            <RichText.Content
              tagName="p"
              className="job-details-one"
              value={jobDetails}
              style={jobDetailsStyle}
            />
          )}
          {socialProfiles.length > 0 && (
            <RenderProfileIcons
              profileStyles={profileStyles}
              profiles={socialProfiles}
            />
          )}
        </div>
      </div>

      {columnNumber > 1 && (
        <div className="team-member-column">
          {secondImageUrl && (
            <div
              style={{
                ...imageStyle,
                backgroundImage: `url(${secondImageUrl})`,
              }}
            />
          )}
          <div style={contactStyle}>
            {secondMemberName && (
              <RichText.Content
                tagName="h3"
                className="member-name-two"
                value={secondMemberName}
                style={memberNameStyle}
              />
            )}
            {secondJobTitle && (
              <RichText.Content
                tagName="h4"
                className="job-title-two"
                value={secondJobTitle}
                style={jobTitleStyle}
              />
            )}
            {secondJobDetails && (
              <RichText.Content
                tagName="p"
                className="job-details-two"
                value={secondJobDetails}
                style={jobDetailsStyle}
              />
            )}
            {socialProfilesTwo.length > 0 && (
              <RenderProfileIcons
                profileStyles={profileStyles}
                profiles={socialProfilesTwo}
              />
            )}
          </div>
        </div>
      )}

      {columnNumber > 2 && (
        <div className="team-member-column">
          {thirdImageUrl && (
            <div
              style={{
                ...imageStyle,
                backgroundImage: `url(${thirdImageUrl})`,
              }}
            />
          )}
          <div style={contactStyle}>
            {thirdMemberName && (
              <RichText.Content
                tagName="h3"
                className="member-name-three"
                value={thirdMemberName}
                style={memberNameStyle}
              />
            )}
            {thirdJobTitle && (
              <RichText.Content
                tagName="h4"
                className="job-title-three"
                value={thirdJobTitle}
                style={jobTitleStyle}
              />
            )}
            {thirdJobDetails && (
              <RichText.Content
                tagName="p"
                className="job-details-three"
                value={thirdJobDetails}
                style={jobDetailsStyle}
              />
            )}
            {socialProfilesThree.length > 0 && (
              <RenderProfileIcons
                profileStyles={profileStyles}
                profiles={socialProfilesThree}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

registerBlockType("gutenberg-essential/block-team-member", {
  title: __("Team Members"),
  icon: TeamMembersIcon,
  category: "essential-blocks",
  attributes: {
    imageSize: {
      type: "string",
      default: "thumbnail",
    },
    imageUrl: {
      type: "string",
    },
    secondImageUrl: {
      type: "string",
    },
    thirdImageUrl: {
      type: "string",
    },
    imageId: {
      type: "number",
    },
    secondImageId: {
      type: "string",
    },
    thirdImageId: {
      type: "string",
    },
    imageHeight: {
      type: "string",
      default: "150",
    },
    imageWidth: {
      type: "string",
      default: "150",
    },
    customSize: {
      type: "boolean",
      default: false,
    },
    borderRadius: {
      type: "string",
      default: 0,
    },
    memberName: {
      selector: ".member-name-one",
      source: "html",
      default: "Name",
    },
    secondMemberName: {
      selector: ".member-name-two",
      source: "html",
      default: "Name",
    },
    thirdMemberName: {
      selector: ".member-name-three",
      source: "html",
      default: "Name",
    },
    jobTitle: {
      selector: ".job-title-one",
      source: "html",
      default: "Job Title",
    },
    secondJobTitle: {
      selector: ".job-title-two",
      source: "html",
      default: "Job Title",
    },
    thirdJobTitle: {
      selector: ".job-title-three",
      source: "html",
      default: "Job Title",
    },
    jobDetails: {
      selector: ".job-details-one",
      source: "html",
      default: "Job Description",
    },
    secondJobDetails: {
      selector: ".job-details-two",
      source: "html",
      default: "Job Description",
    },
    thirdJobDetails: {
      selector: ".job-description-three",
      source: "html",
      default: "Job Description",
    },
    showIcons: {
      type: "boolean",
      default: false,
    },
    contactAlign: {
      type: "string",
      default: "left",
    },
    nameColor: {
      type: "string",
      default: "#000000",
    },
    jobTitleColor: {
      type: "string",
      default: "#000000",
    },
    jobDetailsColor: {
      type: "string",
      default: "#000000",
    },
    nameFontSize: {
      type: "number",
      default: 18,
    },
    jobTitleFontSize: {
      type: "number",
      default: 16,
    },
    jobDetailsFontSize: {
      type: "number",
      default: 12,
    },
    columnNumber: {
      type: "number",
      default: 1,
    },
    socialIconSize: {
      type: "number",
      default: 30,
    },
    socialProfiles: {
      type: "array",
      default: [],
    },
    socialProfilesTwo: {
      type: "array",
      default: [],
    },
    socialProfilesThree: {
      type: "array",
      default: [],
    },
    socialIconSpacing: {
      type: "number",
      default: 10,
    },
    socialIconColor: {
      type: "string",
      default: "#000000",
    },
  },

  edit: edit,
  save: save,
});
