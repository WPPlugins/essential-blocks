/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import { InfoboxIcon } from "../../util/icons";
import Edit from "./components/edit";
import Save from "./components/save";
import metadata from "./block.json";
import "./style.scss";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Infobox"),
  icon: InfoboxIcon,
  keywords: [__("info"), __("box"), __("essential")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("infobox")
  }
};
