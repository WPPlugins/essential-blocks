<?php
/**
 * Functions to register client-side assets (scripts and stylesheets) for the
 * Gutenberg block.
 *
 * @package essential-blocks
 */

/**
 * Registers all block assets so that they can be enqueued through Gutenberg in
 * the corresponding context.
 *
 * @see https://wordpress.org/gutenberg/handbook/designers-developers/developers/tutorials/block-tutorial/applying-styles-with-stylesheets/
 */
function interactive_promo_block_init() {
	// Skip block registration if Gutenberg is not enabled/merged.
	if ( ! function_exists( 'register_block_type' ) ) {
		return;
	}
	$dir = dirname( __FILE__ );

	$index_js = 'interactive-promo/index.js';
	wp_register_script(
		'interactive-promo-block-editor',
		plugins_url( $index_js, __FILE__ ),
		array(
			'wp-blocks',
			'wp-i18n',
			'wp-element',
			'wp-editor',
			'wp-block-editor',
		),
		filemtime( $dir . "/" . $index_js)
	);

	/* Common Styles */
	wp_register_style(
		'interactive-promo-block-style',
		ESSENTIAL_BLOCKS_ADMIN_URL . 'blocks/interactive-promo/style.css',
		array(),
		ESSENTIAL_BLOCKS_VERSION
	);

	register_block_type( 'essential-blocks/interactive-promo', array(
		'editor_script' => 'interactive-promo-block-editor',
		'editor_style'  => 'interactive-promo-block-style',
		'render_callback' => function( $attributes, $content ) {
			if( !is_admin() ) {
				wp_enqueue_style('interactive-promo-block-style');
				wp_enqueue_style(
					'hover-effects-style',
					plugins_url('assets/css/hover-effects.css', dirname(__FILE__)),
					array()
				);
			}
		  	return $content;
	  	}
	) );
}
add_action( 'init', 'interactive_promo_block_init' );
