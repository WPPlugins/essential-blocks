/**
 * WordPress dependeincies
 */
const { __ } = wp.i18n;
const { createBlock } = wp.blocks;
const { enabled_blocks } = EssentialBlocks;

/**
 * Internal dependencies
 */
import Edit from "./components/edit";
import Save from "./components/save";
import metadata from "./block.json";
import "./style.scss";

const { name } = metadata;

export { metadata, name };

function generateLayout(columns) {
  let defaultLayout;

  switch (columns) {
    default:
    case 2:
      defaultLayout = "50-50";
      break;
    case 3:
      defaultLayout = "33-33-33";
      break;
    case 4:
      defaultLayout = "25-25-25-25";
      break;
  }

  return defaultLayout;
}

export const settings = {
  title: __("EB row"),
  icon: "heart",
  keywords: [__("row"), __("layout"), __("column")],
  edit: Edit,
  getEditWrapperProps(attributes) {
    const { id, layout, columns, hasAlignmentControls } = attributes;

    // If no layout is seleted, return the following.
    if (!layout) {
      return { "data-id": id, "data-columns": columns, "data-layout": "none" };
    }

    if (hasAlignmentControls === false) {
      return { "data-align": "" };
    }

    return { "data-id": id, "data-columns": columns, "data-layout": layout };
  },
  save: Save,
  supports: {
    inserter: true,
    align: ["wide", "full"],
    coBlocksSpacing: true
  },
  transform: {
    from: [
      {
        type: "prefix",
        prefix: "row",
        transform: content =>
          createBlock("essential-blocks/column", { content })
      },
      ...[2, 3, 4].map(columns => ({
        type: "prefix",
        prefix: Array(columns + 1).join(":") + "row",
        transform(content) {
          return createBlock("essential-blocks/column", {
            content,
            columns,
            layout: generateLayout(columns)
          });
        }
      }))
    ]
  }
};
