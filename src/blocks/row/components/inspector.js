/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { Fragment } = wp.element;
const {
	PanelBody,
	SelectControl,
	RangeControl,
	ButtonGroup,
	Button,
	IconButton,
	BaseControl,
	ColorPalette
} = wp.components;
const { InspectorControls, PanelColorSettings, MediaUpload } = wp.editor;

/**
 * Internal dependencies
 */
import {
	LAYOUTS,
	BACKGROUND_TYPES,
	IMAGE_SIZES,
	IMAGE_ATTACHMENT,
	BACKGROUND_REPEAT,
	BORDER_TYPES
} from "./constants";
import DimentionsControl from "../../../util/dimentions-control";
import UnitControl from "../../../util/unit-control";
import GradientColorControl from "../../../util/gradient-color-controller";
import ImageAvater from "../../../util/image-avatar/ImageAvater";

const Inspector = ({ attributes, setAttributes }) => {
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

	const gutterMax = gutterUnit === "em" ? 5 : 100;
	const gutterStep = gutterUnit === "em" ? 0.1 : 1;

	return (
		<InspectorControls keys="controls">
			<PanelBody>
				<RangeControl
					label={__("Columns")}
					value={columns}
					onChange={columns => setAttributes({ columns })}
					min={1}
					max={6}
				/>
				<BaseControl label={__("Layouts")}>
					<ButtonGroup>
						{LAYOUTS.map(item => (
							<Button
								isSmall
								isPrimary={layout === item.value}
								onChange={() =>
									setAttributes({
										layout: item.value
									})
								}
							>
								{item.label}
							</Button>
						))}
					</ButtonGroup>
				</BaseControl>

				<UnitControl
					selectedUnit={gutterUnit}
					unitTypes={[
						{ label: "px", value: "px" },
						{ label: "%", value: "%" },
						{ label: "em", value: "em" }
					]}
					onClick={gutterUnit => setAttributes({ gutterUnit })}
				/>
				<RangeControl
					label={__("Column Gutter")}
					value={columnGutter}
					allowReset
					onChange={columnGutter => setAttributes({ columnGutter })}
					min={0}
					max={gutterMax}
					step={gutterStep}
				/>

				<PanelBody title={__("Background Settings")} initialOpen={false}>
					<BaseControl label={__("Layouts")}>
						<ButtonGroup>
							{BACKGROUND_TYPES.map(item => (
								<Button
									isLarge
									isPrimary={backgroundType === item.value}
									isDefault={backgroundType !== item.value}
									onClick={() =>
										setAttributes({
											backgroundType: item.value
										})
									}
								>
									{item.label}
								</Button>
							))}
						</ButtonGroup>
					</BaseControl>

					{backgroundType === "fill" && (
						<PanelColorSettings
							title={__("Background Color")}
							initialOpen={false}
							colorSettings={[
								{
									value: backgroundColor,
									onChange: backgroundColor =>
										setAttributes({ backgroundColor }),
									label: ""
								}
							]}
						/>
					)}

					{backgroundType === "gradient" && (
						<PanelBody title={__("Gradient Color")} initialOpen={false}>
							<GradientColorControl
								colorOne="red"
								colorTwo="blue"
								angle={45}
								onChange={backgroundGradient =>
									setAttributes({ backgroundGradient })
								}
							/>
						</PanelBody>
					)}

					{backgroundType === "image" && (
						<PanelBody title={__("Image Settings")}>
							<MediaUpload
								onSelect={media =>
									setAttributes({
										imageID: media.id,
										imageURL: media.url
									})
								}
								type="image"
								value={imageID}
								render={({ open }) =>
									!imageURL && (
										<IconButton
											className="eb-image-upload-button"
											label={__("Upload Image")}
											icon="format-image"
											onClick={open}
										/>
									)
								}
							/>
							{imageURL && (
								<Fragment>
									<ImageAvater
										imageUrl={imageURL}
										onDeleteImage={() => setAttributes({ imageURL: null })}
									/>

									<BaseControl label={__("Image Size")}>
										<ButtonGroup>
											{IMAGE_SIZES.map(item => (
												<Button
													isLarge
													isPrimary={imageSize === item.value}
													isDefault={imageSize !== item.value}
													onClick={() =>
														setAttributes({
															imageSize: item.value
														})
													}
												>
													{item.label}
												</Button>
											))}
										</ButtonGroup>
									</BaseControl>

									<BaseControl label={__("Image Attachment")}>
										<ButtonGroup>
											{IMAGE_ATTACHMENT.map(item => (
												<Button
													isLarge
													isPrimary={imageAttachment === item.value}
													isDefault={imageAttachment !== item.value}
													onClick={() =>
														setAttributes({
															imageAttachment: item.value
														})
													}
												>
													{item.label}
												</Button>
											))}
										</ButtonGroup>
									</BaseControl>

									<SelectControl
										label={__("Background Repeat")}
										value={imageRepeat}
										options={BACKGROUND_REPEAT}
										onChange={imageRepeat => setAttributes({ imageRepeat })}
									/>
								</Fragment>
							)}
						</PanelBody>
					)}
				</PanelBody>

				<PanelBody title={__("Border")} initialOpen={false}>
					<BaseControl label={__("Border Color")}>
						<ColorPalette
							value={borderColor}
							onChange={borderColor => setAttributes({ borderColor })}
						/>
					</BaseControl>

					<RangeControl
						label={__("Border Width")}
						value={borderWidth}
						allowReset
						onChange={borderWidth => setAttributes({ borderWidth })}
						min={0}
						max={20}
					/>

					<SelectControl
						label={__("Border Type")}
						value={borderType}
						options={BORDER_TYPES}
						onChange={borderType => setAttributes({ borderType })}
					/>
				</PanelBody>

				<PanelBody title={__("Margin & Padding")} initialOpen={false}>
					<UnitControl
						selectedUnit={marginUnit}
						unitTypes={[
							{ label: "px", value: "px" },
							{ label: "%", value: "%" },
							{ label: "em", value: "em" }
						]}
						onClick={marginUnit => setAttributes({ marginUnit })}
					/>

					<DimentionsControl
						label={__("Margin")}
						top={marginTop}
						right={marginRight}
						bottom={marginBottom}
						left={marginLeft}
						onChange={({ top, right, bottom, left }) =>
							setAttributes({
								marginTop: top,
								marginRight: right,
								marginBottom: bottom,
								marginLeft: left
							})
						}
					/>

					<UnitControl
						selectedUnit={paddingUnit}
						unitTypes={[
							{ label: "px", value: "px" },
							{ label: "%", value: "%" },
							{ label: "em", value: "em" }
						]}
						onClick={paddingUnit => setAttributes({ paddingUnit })}
					/>

					<DimentionsControl
						label={__("Padding")}
						top={paddingTop}
						right={paddingRight}
						bottom={paddingBottom}
						left={paddingLeft}
						onChange={({ top, right, bottom, left }) =>
							setAttributes({
								paddingTop: top,
								paddingRight: right,
								paddingBottom: bottom,
								paddingLeft: left
							})
						}
					/>
				</PanelBody>

				<PanelBody title={__("Shadow")} initialOpen={false}>
					<BaseControl label={__("Shadow Color")}>
						<ColorPalette
							value={shadowColor}
							onChange={shadowColor => setAttributes({ shadowColor })}
						/>
					</BaseControl>

					<RangeControl
						label={__("Horizontal Offset")}
						value={hOffset}
						allowReset
						onChange={hOffset => setAttributes({ hOffset })}
						min={0}
						max={30}
					/>

					<RangeControl
						label={__("Vertical Offset")}
						value={vOffset}
						allowReset
						onChange={vOffset => setAttributes({ vOffset })}
						min={0}
						max={30}
					/>

					<RangeControl
						label={__("Shadow Blur")}
						value={blur}
						allowReset
						onChange={blur => setAttributes({ blur })}
						min={0}
						max={30}
					/>

					<RangeControl
						label={__("Shadow Spread")}
						value={spread}
						allowReset
						onChange={spread => setAttributes({ spread })}
						min={0}
						max={30}
					/>
				</PanelBody>
			</PanelBody>
		</InspectorControls>
	);
};

export default Inspector;
