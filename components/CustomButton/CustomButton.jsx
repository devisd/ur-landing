import PropTypes from 'prop-types';

const CustomButton = ({ type, className, children }) => {
  return (
    <>
      <button type={`${type}`} className={className}>
        {children}
      </button>
    </>
  );
};

CustomButton.prototype = {
  type: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};

CustomButton.defaultProps = {
  type: 'button',
  className: '',
};

export default CustomButton;
