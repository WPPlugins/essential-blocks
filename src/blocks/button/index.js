/**
 * WordPress dependeincies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import Save from "./components/save";
import Edit from "./components/edit";
import { ButtonIcon } from "../../util/icons";
import metadata from "./block.json";

/**
 * Import styles
 */
import "./style.scss";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Button"),
  icon: ButtonIcon,
  keywords: [__("button"), __("essential"), __("link")],
  category: "essential-blocks",
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("button")
  }
};
