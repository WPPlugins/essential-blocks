import "./style.scss";

import { ATTRIBUTES } from "./attributes";
import Edit from "./components/edit";
import Save from "./components/save";
import { AccordionIcon } from "../util/icons";

const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;

registerBlockType("essential-blocks/block-accordion", {
  title: __("Accordion"),
  icon: AccordionIcon,
  category: "essential-blocks",
  attributes: ATTRIBUTES,
  edit: Edit,
  save: Save,
});
