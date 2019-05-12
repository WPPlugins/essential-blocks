/**
 * WordPress depencencies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import { CountdownIcon } from "../../util/icons";
import Edit from "./components/edit";
import Save from "./components/save";
import "./style.scss";

import metadata from "./block.json";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Countdown"),
  icon: CountdownIcon,
  keywords: [__("countdown"), __("counter"), __("essential")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("countdown")
  }
};

