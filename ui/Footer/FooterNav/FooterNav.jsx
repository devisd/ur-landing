import Link from 'next/link';
import Heading from '../../../components/Heading';
import PropTypes from 'prop-types';
import styles from '../../../styles/ui/Footer/FooterNav.module.scss';
import cn from 'classnames';
function FooterNav({ title, type, className }) {
  return (
    <>
      <div className={cn(styles['nav'], className)}>
        <Heading tag={'h4'} text={title} className={styles['nav__heading']} />
        <ul className={styles['nav__list']}>
          {type?.map(({ id, title, path }) => {
            return (
              <li key={id} className={styles['nav__item']}>
                <Link href={path} className={styles['nav__link']}>
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

FooterNav.propTypes = {};

export default FooterNav;
