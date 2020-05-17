<?php

function block_categories($categories, $post)
{
    if ($post->post_type === 'post' || $post->post_type === 'page' || $post->post_type === 'wp_block') {
        $categories = array_merge($categories, [
            [
                'slug' => 'essential-blocks',
                'title' => __('Essential Blocks', 'essential-blocks'),
            ],
        ]);
    }
    return $categories;

}
add_filter('block_categories', 'block_categories', 10, 2);
