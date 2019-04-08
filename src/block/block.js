import './style.scss';
import './editor.scss';

const {__} = wp.i18n;
const {registerBlockType} = wp.blocks;

registerBlockType('cgb/block-gutenberg-essential', {
  title: __('gutenberg-essential Block'),
  icon: 'shield',
  category: 'common',

  edit({props}) {
    return <div>EDIT</div>;
  },
  save({props}) {
    return <div>SAVE</div>;
  },
});
