import PropTypes from 'prop-types';

function Icon({ name, color, size, className }) {
  return (
    <svg
      className={`${className}`}
      fill={color}
      stroke={color}
      width={size}
      height={size}
    >
      <use href={`./svgs/sprite.svg#${name}`} />
    </svg>
  );
}

Icon.propTypes = {
  name: PropTypes.string,
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.string,
};

Icon.defaultProps = {
  name: '',
  color: '#212023',
  size: '20',
  className: '',
};

export default Icon;
