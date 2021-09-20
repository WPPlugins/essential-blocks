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
function wrapper_block_init() {
	// Skip block registration if Gutenberg is not enabled/merged.
	if ( ! function_exists( 'register_block_type' ) ) {
		return;
	}
	$dir = dirname( __FILE__ );

	$index_js = 'wrapper/index.js';
	wp_register_script(
		'wrapper-block-editor',
		plugins_url( $index_js, __FILE__ ),
		array(
			'wp-blocks',
			'wp-i18n',
			'wp-element',
			'wp-editor',
			'wp-block-editor',
		),
		filemtime( "$dir/$index_js" )
	);

	/* Common Styles */
	wp_register_style(
		'wrapper-block-style',
		ESSENTIAL_BLOCKS_ADMIN_URL . 'blocks/wrapper/style.css',
		array(),
		ESSENTIAL_BLOCKS_VERSION
	);

	/* Frontend Script */
	wp_register_script(
		'essential-blocks-wrapper-frontend',
		ESSENTIAL_BLOCKS_ADMIN_URL . 'blocks/wrapper/frontend.js',
		array( "jquery","wp-editor"),
		ESSENTIAL_BLOCKS_VERSION,
		true
	);

	register_block_type( 'essential-blocks/wrapper', array(
		'editor_script' => 'wrapper-block-editor',
		'editor_style'  => 'wrapper-block-style',
		'render_callback' => function( $attributes, $content ) {
			if( !is_admin() ) {
				wp_enqueue_script('essential-blocks-wrapper-frontend');
				wp_enqueue_style('wrapper-block-style');
			}
		  	return $content;
	  	}
	) );
}
add_action( 'init', 'wrapper_block_init' );
