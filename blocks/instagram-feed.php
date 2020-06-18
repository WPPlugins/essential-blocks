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
function instagram_feed_block_init() {
	// Skip block registration if Gutenberg is not enabled/merged.
	if ( ! function_exists( 'register_block_type' ) ) {
		return;
	}
	$dir = dirname( __FILE__ );

	$index_js = 'instagram-feed/index.js';
	wp_register_script(
		'instagram-feed-block-editor',
		plugins_url( $index_js, __FILE__ ),
		array(
			'wp-blocks',
			'wp-i18n',
			'wp-element',
		),
		filemtime( "$dir/$index_js" )
	);

	$editor_css = 'instagram-feed/editor.css';
	wp_register_style(
		'instagram-feed-block-editor',
		plugins_url( $editor_css, __FILE__ ),
		array(),
		filemtime( "$dir/$editor_css" )
	);

	$style_css = 'instagram-feed/style.css';
	wp_register_style(
		'instagram-feed-block',
		plugins_url( $style_css, __FILE__ ),
		array(),
		filemtime( "$dir/$style_css" )
	);

	register_block_type(
        'essential-blocks/instagram-feed', 
        array(
			'editor_script' => 'instagram-feed-block-editor',
			'editor_style'  => 'instagram-feed-block-editor',
			'style'         => 'instagram-feed-block',
            'render_callback' => 'essential_blocks_instagram_render_callback',
            'attributes' => array(
                'token' => array(
                    'type' => 'string',
                    'default' => '',
                ),
                'columns' => array(
                    'type' => 'number',
                    'default' => '4',
                ),
                'numberOfImages' => array(
                    'type' => 'number',
                    'default' => 4,
                ),
                'imageSpace' => array(
                    'type' => 'number',
                    'default' => 0,
                ),
                'displayProfile' => array(
                    'type' => 'boolean',
                    'default' => false,
                ),
                'displayLike' => array(
                    'type' => 'boolean',
                    'default' => true,
                ),
                'displayComment' => array(
                    'type' => 'boolean',
                    'default' => true,
                ),
                'backgroundColor' => array(
                    'type' => 'string',
                    'default' => 'transparent',
                ),
                'backgroundColor' => array(
                    'type' => 'string',
                    'default' => 'transparent',
                ),
                'hoverColor' => array(
                    'type' => 'string',
                    'default' => '#7967ff',
                ),
                'hoverOpacity' => array(
                    'type' => 'number',
                    'default' => 0.5,
                ),
                'likeColor' => array(
                    'type' => 'string',
                    'default' => '#ffffff',
                ),
                'commentColor' => array(
                    'type' => 'string',
                    'default' => '#ffffff',
                ),
                'sortBy' => array(
                    'type' => 'string',
                    'default' => 'most_recent',
                ),
                'nameColor' => array(
                    'type' => 'string',
                    'default' => '#000000',
                ),
                'detailsColor' => array(
                    'type' => 'string',
                    'default' => '#000000',
                ),
                'nameFontSize' => array(
                    'type' => 'number',
                    'default' => 36,
                ),
                'nameSizeUnit' => array(
                    'type' => 'string',
                    'default' => 'px',
                ),
                'detailsFontSize' => array(
                    'type' => 'number',
                    'default' => 18,
                ),
                'detailsSizeUnit' => array(
                    'type' => 'string',
                    'default' => 'px',
                ),
                'borderRadius' => array(
                    'type' => 'number',
                    'default' => 0,
                ),
                'selectedStyle' => array(
                    'type' => 'string',
                    'default' => 'basic',
                ),
                'fontFamily' => array(
                    'type' => 'string',
                ),
                'displayDate' => array(
                    'type' => 'boolean',
                    'default' => true,
                ),
                'preview' => array(
                    'type' => 'boolean',
                    'default' => false,
                ),
            ),
        )
    );
}
add_action( 'init', 'instagram_feed_block_init' );

