import PropTypes from 'prop-types';
import Heading from '../../components/Heading';
import styles from '../../styles/ui/Brief.module.scss';

const Brief = ({ children, tag, text, className, classNameHeading }) => {
  return (
    <div className={`${styles['brief']} ${className}`} id="brief">
      <Heading
        tag={tag}
        text={text}
        className={`${styles['heading']} ${classNameHeading}`}
      />
      {children}
    </div>
  );
};

Brief.prototype = {
  children: PropTypes.element.isRequired,
  className: PropTypes.string,
  classNameHeading: PropTypes.string,
  text: PropTypes.string,
  tag: PropTypes.string,
};

Brief.defaultProps = {
  className: '',
  classNameHedding: '',
  text: '',
  tag: '',
};

export default Brief;
