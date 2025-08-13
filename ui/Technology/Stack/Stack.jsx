import React from 'react';
import PropTypes from 'prop-types';
import styles from '../../../styles/ui/Technology/Stack.module.scss';

function Stack({ stacks, descr }) {
  return (
    <div className={styles['stack']}>
      <ul className={styles['stack__list']}>
        {stacks?.map(el => {
          return (
            <li className={styles['stack__item']} key={el.id}>
              <span className={styles['stack__text']}>{el.stack}</span>
            </li>
          );
        })}
      </ul>
      <div className={styles['descr']}>
        <p className={styles['descr__text']}>{descr}</p>
      </div>
    </div>
  );
}

Stack.propTypes = {
  className: PropTypes.array,
  descr: PropTypes.string,
};

Stack.defaultProps = {
  className: [],
  descr: '',
};

export default Stack;
