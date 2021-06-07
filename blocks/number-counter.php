<?php

/**
 * Registers all block assets so that they can be enqueued through the block editor
 * in the corresponding context.
 *
 * @see https://developer.wordpress.org/block-editor/tutorials/block-tutorial/applying-styles-with-stylesheets/
 */


function counter_block_init()
{
	// Skip block registration if Gutenberg is not enabled/merged.
	if (!function_exists('register_block_type')) {
		return;
	}
	$dir = dirname(__FILE__);

	$index_js = 'number-counter/index.js';
	wp_register_script(
		'number-counter-block-editor',
		plugins_url($index_js, __FILE__),
		array(
			'wp-blocks',
			'wp-i18n',
			'wp-element',
		),
		filemtime("$dir/$index_js")
	);

	// $editor_css = 'number-counter/editor.css';
	// wp_register_style(
	// 	'number-counter-block-editor',
	// 	plugins_url($editor_css, __FILE__),
	// 	array(),
	// 	filemtime("$dir/$editor_css")
	// );

	// $style_css = 'number-counter/style.css';
	// wp_register_style(
	// 	'number-counter-block',
	// 	plugins_url($style_css, __FILE__),
	// 	array(),
	// 	filemtime("$dir/$style_css")
	// );

	$frontend_js = 'number-counter/frontend.js';
	wp_register_script(
		'essential-blocks-number-counter-frontend',
		plugins_url($frontend_js, __FILE__),
		array("jquery"),
		filemtime("$dir/$frontend_js"),
		true
	);


	register_block_type('essential-blocks/number-counter', array(
		'editor_script' => 'number-counter-block-editor',
		// 'editor_style'  => 'number-counter-block-editor',
		// 'style'         => 'number-counter-block',
		'script' => 'essential-blocks-number-counter-frontend'
	));
}
add_action('init', 'counter_block_init');
