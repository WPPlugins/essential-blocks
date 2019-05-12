<?php

function eb_init_block_notice()
{
    register_block_type('essential-blocks/block-notice', array(
        'attributes' => array(
            'marginTop' => array(
                'type' => 'number',
            ),
            'marginRight' => array(
                'type' => 'number',
            ),
            'marginBottom' => array(
                'type' => 'number',
            ),
            'marginLeft' => array(
                'type' => 'number',
            ),
        ),
    ));
}

add_action('init', 'eb_init_block_notice')

?>
