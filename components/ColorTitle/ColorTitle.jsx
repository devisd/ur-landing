import React from 'react';
import PropTypes from 'prop-types';

function ColorTitle({ className, children }) {
  return <div className={className}>{children}</div>;
}

ColorTitle.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

ColorTitle.defaultProps = {
  className: '',
  children: null,
};
export default ColorTitle;
