import { useState } from 'react';
import Heading from '../../../components/Heading/Heading';
import cn from 'classnames';
import styles from '../../../styles/ui/Process/ProcessLaptop/ProcessCard.module.scss';
import { ProcessInfo } from '../../../constants/constants';

function ProcessCardLaptop() {
  const [select, setSelect] = useState(0);
  const [active, setActive] = useState(ProcessInfo[0].id);

  const handleClick = (id, i) => {
    setSelect(id);
    setActive(i);
  };

  return (
    <>
      {ProcessInfo?.map((card, i) => {
        return (
          <li
            key={i}
            className={cn(
              styles['card'],
              active !== i ? styles['card'] : styles['active']
            )}
            onClick={() => handleClick(card.id, i)}
          >
            <div
              className={cn(
                styles['card__top'],
                active !== i ? styles['card__top'] : styles['card__top--active']
              )}
            >
              <Heading
                className={styles['card__title']}
                text={card.title}
                tag="h3"
              />
              <span
                className={cn(
                  styles['card__number'],
                  active !== i
                    ? styles['card__number']
                    : styles['card__number--active']
                )}
              >
                {card.num}
              </span>
            </div>
            <div
              className={cn(
                styles['card__bottom'],
                active !== i
                  ? styles['card__bottom']
                  : styles['card__bottom--active']
              )}
            >
              <p
                className={cn(
                  styles['card__descr'],
                  active !== i
                    ? styles['card__descr']
                    : styles['card__descr--active']
                )}
              >
                {card.descr}
              </p>
            </div>
          </li>
        );
      })}
    </>
  );
}

export default ProcessCardLaptop;
