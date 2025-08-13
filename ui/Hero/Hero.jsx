import React from 'react';
import styles from '../../styles/ui/Hero.module.scss';
import Heading from '../../components/Heading';
import Description from '../../components/Description/Description';
import PropTypes from 'prop-types';
import { Link } from 'next-scroll';

const Hero = ({
  classNameTitle,
  classNameDescr,
  classNameBtn,
  className,
  descr,
  text,
}) => {
  return (
    <div className={`${styles.hero} ${className}`}>
      <Heading className={`${styles.title} ${classNameTitle}`} text={text} />

      <Description
        className={`${styles.descr} ${classNameDescr}`}
        description={descr}
      />
       <Link
        to="footer"
        className={`${styles.button} ${classNameBtn}`}
        offset={650}
        duration={300}
      >
        Create project
      </Link>
    </div>
  );
};

Hero.prototype = {
  classNameTitle: PropTypes.string,
  classNameDescr: PropTypes.string,
  classNameBtn: PropTypes.string,
  className: PropTypes.string,
  descr: PropTypes.string,
  text: PropTypes.string,
};

Hero.defaultProps = {
  classNameTitle: '',
  classNameDescr: '',
  classNameBtn: '',
  className: '',
  descr: '',
  text: '',
};
export default Hero;
