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
import { PricingTableIcon } from "../../util/icons";
import metadata from "./block.json";
import "./style.scss";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Pricing Table"),
  icon: PricingTableIcon,
  keywords: [__("comparison"), __("price"), __("essentail")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("pricing_table")
  }
};
