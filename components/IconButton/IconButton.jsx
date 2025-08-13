import React from 'react';
import PropTypes from 'prop-types';

function IconButton({ type, className, children, onClick }) {
  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  );
}

IconButton.prototype = {
  type: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};

IconButton.defaultProps = {
  type: 'button',
  className: '',
  onClick: () => {},
};

export default IconButton;
