<?php
/**
 * Plugin Name: Essential Blocks
 * Plugin URI: https://essential-blocks.com
 * Description: The Ultimate Blocks Library for WordPress Gutenberg editor.
 * Author: WPDeveloper
 * Author URI: https://wpdeveloper.net
 * Version: 1.3.1
 * License: GPL2+
 * License URI: http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain: essential-blocks
 *
 * @package Essential_Blocks
 */

// Exit if accessed directly.
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Block Initializer.
 */

// Define things
define('ESSENTIAL_BLOCKS_DIR_PATH', plugin_dir_path(__FILE__));
define('ESSENTIAL_BLOCKS_ADMIN_URL', plugin_dir_url(__FILE__));
define('ESSENTIAL_BLOCKS_FILE', __FILE__);

/**
 * Block Initializer.
 */
require_once ESSENTIAL_BLOCKS_DIR_PATH . 'admin/includes/essential-admin.php';
require_once ESSENTIAL_BLOCKS_DIR_PATH . 'includes/init.php';
require_once ESSENTIAL_BLOCKS_DIR_PATH . 'includes/instagram-feed.php';
require_once ESSENTIAL_BLOCKS_DIR_PATH . 'includes/font-loader.php';
require_once ESSENTIAL_BLOCKS_DIR_PATH . 'includes/post-meta.php';

// Initialize The Plugin
new EssentialAdmin('essensial-blocks', '1.3.1');
