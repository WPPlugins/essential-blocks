/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import { ImageComparisonIcon } from "../../util/icons";
import Edit from "./components/edit";
import Save from "./components/save";
import "./style.scss";
import metadata from "./block.json";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Image Comparison"),
  icon: ImageComparisonIcon,
  keywords: [__("image"), __("compare"), __("essential")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("image_comparison")
  }
};
