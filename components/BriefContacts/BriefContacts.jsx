import Link from 'next/link';
import React from 'react';
import SvgLocation from '../Icon/Location';
import SvgWebsite from '../Icon/Website';
import SvgTelegram from '../Icon/Telegram';
import SvgEmail from '../Icon/Email';
import styles from '../../styles/components/BriefContacts.module.scss';
import PropTypes from 'prop-types';

export default function BriefContacts({ classNameContacts }) {
  return (
    <ul className={`${styles['brief-contacts']} ${classNameContacts}`}>
      <li className={styles['brief-contacts__item']}>
        <span className={styles['brief-contacts__title']}>Brief: </span>
        <Link href="/#brief" className={styles['brief-contacts__link']}>
          Website
          <SvgWebsite className={styles['brief-contacts__icon']} />
        </Link>
      </li>
      <li className={styles['brief-contacts__item']}>
        <span className={styles['brief-contacts__title']}>Partnership: </span>
        <Link
          href="https://t.me/his_slowlife"
          className={styles['brief-contacts__link']}
        >
          his_slowlife
          <SvgTelegram className={styles['brief-contacts__icon']} />
        </Link>
      </li>
      <li className={styles['brief-contacts__item']}>
        <span className={styles['brief-contacts__title']}>Email: </span>
        <Link
          href="mailto:ur.tools.and.services@gmail.com"
          className={styles['brief-contacts__link']}
        >
          write to us
          <SvgEmail className={styles['brief-contacts__icon']} />
        </Link>
      </li>
      <li className={styles['brief-contacts__item']}>
        <Link
          href="https://goo.gl/maps/9ArvgjrzvREpfNPN9"
          className={styles['brief-contacts__link']}
        >
          Turkey, Alanya
          <SvgLocation className={styles['brief-contacts__icon']} />
        </Link>
      </li>
    </ul>
  );
}

BriefContacts.prototype = {
  classNameContacts: PropTypes.string,
};

BriefContacts.defaultProps = {
  classNameContacts: '',
};
