/**
 * Gutenberg Blocks
 *
 * All blocks related JavaScript files should be imported here.
 * You can create a new block folder in this dir and include code
 * for that block here as well.
 *
 * All blocks should be included here since this is the file that
 * Webpack is compiling as the input file.
 */

const {
  registerBlockType,
  unstable__bootstrapServerSideBlockDefinitions
} = wp.blocks;

import * as accordion from "./blocks/accordion";
import * as button from "./blocks/button";
import * as callToAction from "./blocks/call-to-action";
import * as countdown from "./blocks/countdown";
import * as flipbox from "./blocks/flipbox";
import * as infobox from "./blocks/infobox";
import * as interactivePromo from "./blocks/interactive-promo";
import * as notice from "./blocks/notice";
import * as pricingTable from "./blocks/pricing-table";
import * as progressBar from "./blocks/progress-bar";
import * as social from "./blocks/social";
import * as teamMember from "./blocks/team-member";
import * as testimonial from "./blocks/testimonial";
import * as imageComparison from "./blocks/image-comparison";
import * as wrapper from "./blocks/wrapper";
// import * as column from "./blocks/row/column";
// import * as row from "./blocks/row";

export function registerBlocks() {
  return [
    accordion,
    button,
    callToAction,
    countdown,
    flipbox,
    infobox,
    interactivePromo,
    notice,
    pricingTable,
    progressBar,
    social,
    teamMember,
    testimonial,
    imageComparison,
    wrapper,
    // column,
    // row
  ].forEach(block => {
    if (!block) {
      return;
    }

    const { name, settings, metadata } = block;

    if (metadata) {
      unstable__bootstrapServerSideBlockDefinitions({ [name]: metadata });
    }
    registerBlockType(name, settings);
  });
}
registerBlocks();

// Add/ Update Category Icon
import "./util/update-category-icon";
