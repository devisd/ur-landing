import Link from 'next/link';
import PropTypes from 'prop-types';

const OpenAllButton = ({ href, className, title, onClick }) => {
  return (
    <>
      <Link href={`${href}`} className={className} onClick={onClick}>
        {title}
      </Link>
    </>
  );
};

OpenAllButton.prototype = {
  href: PropTypes.string,
  className: PropTypes.string,
  title: PropTypes.string,
  onClick: PropTypes.func,
};

OpenAllButton.defaultProps = {
  href: '#',
  className: '',
  title: '',
  onClick: () => {},
};

export default OpenAllButton;
