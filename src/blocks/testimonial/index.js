/**
 * WordPress dependencies
 */
const { __ } = wp.i18n;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import { TestimonialIcon } from "../../util/icons";
import Edit from "./component/edit";
import Save from "./component/save";
import metadata from "./block.json";
import "./style.scss";

const { name } = metadata;

export { metadata, name };

export const settings = {
  title: __("EB Testimonial"),
  icon: TestimonialIcon,
  keywords: [__("testimonial"), __("about"), __("quote")],
  edit: Edit,
  save: Save,
  supports: {
    inserter: enabled_blocks.includes("testimonial")
  }
};
