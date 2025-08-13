import React from 'react';
import { JoinCards } from '../../../constants/constants';
import styles from '../../../styles/ui/Services/Join.module.scss';

export default function JoinList() {
  return (
    <ul className={styles['join__list']}>
      {JoinCards?.map(card => {
        return (
          <li key={card.id} className={styles['join__item']}>
            <div className={styles['join__right']}>
              <span className={styles['join__num']}>{card.num}</span>
            </div>
            <div className={styles['join__left']}>
              <h3 className={styles['join__heading']}>{card.title}</h3>
              <p className={styles['join__descr']}>{card.descr}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
