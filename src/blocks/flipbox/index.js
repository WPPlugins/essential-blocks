/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/*
 * Internal dependencies
 */
import { FlipboxIcon } from "../../util/icons";
import Edit from "./components/edit";
import Save from "./components/save";
import "./style.scss";
import metadata from "./block.json";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Flipbox"),
  icon: FlipboxIcon,
  keywords: [__("flipbox"), __("essential"), __("box")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("flipbox")
  }
};
