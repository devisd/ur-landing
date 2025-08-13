import React from 'react';
import PropTypes from 'prop-types';
import Heading from '../../../components/Heading';
import styles from '../../../styles/ui/Services/ProceedCard.module.scss';

function ProceedCard({
  classNameCard,
  classNameCircle,
  classNameNum,
  classNameRight,
  color,
  num,
  text,
  descr,
  descrTwo,
  descrThree,
}) {
  return (
    <li className={`${styles['proceed__item']} ${classNameCard}`}>
      <span
        className={`${styles['proceed__circle']} ${classNameCircle}`}
        style={{ backgroundColor: `${color}` }}
      >
        <span className={`${styles['proceed__num']} ${classNameNum}`}>
          {num}
        </span>
      </span>
      <div className={`${styles['proceed__right']} ${classNameRight}`}>
        <Heading text={text} className={styles['proceed__heading']} />
        <p className={styles['proceed__descr']}>
          <span style={{ marginBottom: '12px', display: 'inline-block' }}>
            {descr}
          </span>
          <span style={{ marginBottom: '12px', display: 'inline-block' }}>
            {descrTwo}
          </span>
          <span>{descrThree}</span>
        </p>
      </div>
    </li>
  );
}

ProceedCard.propTypes = {
  classNameCard: PropTypes.string,
  classNameCircle: PropTypes.string,
  classNameNum: PropTypes.string,
  classNameRight: PropTypes.string,
  color: PropTypes.string,
  num: PropTypes.string,
  text: PropTypes.string,
  descr: PropTypes.string,
  descrTwo: PropTypes.string,
  descrThree: PropTypes.string,
};
ProceedCard.defaultProps = {
  classNameCard: '',
  classNameCircle: '',
  classNameNum: '',
  classNameRight: '',
  color: '',
  num: '',
  text: '',
  descr: '',
  descrTwo: '',
  descrThree: '',
};
export default ProceedCard;
