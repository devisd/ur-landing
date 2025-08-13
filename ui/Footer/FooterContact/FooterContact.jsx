import Link from 'next/link';
import PropTypes from 'prop-types';
import { Contacts } from '../../../constants/constants';
import Heading from '../../../components/Heading';
import styles from '../../../styles/ui/Footer/FooterContact.module.scss';

function FooterContact({ title }) {
  return (
    <>
      <div className={styles['contact']}>
        <Heading
          tag={'h4'}
          text={title}
          className={styles['contact__heading']}
        />
        <ul className={styles['contact__list']}>
          {Contacts?.map(({ id, name, mail }) => {
            return (
              <li key={id} className={styles['contact__item']}>
                <span className={styles['contact__name']}>{name}</span>
                <Link href={mail} className={styles['contact__link']}>
                  Telegram
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

FooterContact.propTypes = {};

export default FooterContact;
