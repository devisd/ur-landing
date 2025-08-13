import PropTypes from 'prop-types';

const Heading = ({ tag, text, className }) => {
  const Tag = tag || 'h1';
  return <Tag className={className}>{text}</Tag>;
};

Heading.prototype = {
  className: PropTypes.string,
  text: PropTypes.string,
};

Heading.defaultProps = {
  className: '',
  text: '',
};

export default Heading;
