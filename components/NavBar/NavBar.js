import Link from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import OpenAllButton from '../OpenAllButton/OpenAllButton';
import { Navigation } from '../../constants/constants';
import styles from '../../styles/components/NavBar.module.scss';
import cn from 'classnames';
import ContactsButton from './ContactsButton';

const NavBar = ({ openMenu, setOpenMenu }) => {
  const router = useRouter();

  return (
    <>
      <nav
        className={cn(styles['navbar'], {
          [styles['navbar--open']]: openMenu,
        })}
      >
        <ul className={styles['navbar__list']}>
          {Navigation?.map(({ id, title, path }) => {
            return (
              <li
                key={id}
                className={
                  router.pathname == path
                    ? `${styles['navbar__item']} ${styles['active']}`
                    : `${styles['navbar__item']}`
                }
              >
                <Link
                  href={path}
                  className={styles['navbar__link']}
                  onClick={() => setOpenMenu(false)}
                  offset={100}
                  duration={700}
                >
                  {title}
                </Link>
              </li>
            );
          })}
          <li className={styles['navbar__item']}>
            <ContactsButton onClick={() => setOpenMenu(false)} />
          </li>
        </ul>
        <Link
          href={'#brief'}
          className={styles['navbar__btn']}
          offset={100}
          duration={700}
        >
          Start project
        </Link>
        {/* <OpenAllButton
          title={'Start project'}
          className={styles['navbar__btn']}
          onClick={() => setOpenMenu(false)}
        /> */}
      </nav>
    </>
  );
};

NavBar.propTypes = {
  openMenu: PropTypes.bool,
  setOpenMenu: PropTypes.func,
};

NavBar.defaultProps = {
  openMenu: false,
  setOpenMenu: () => {},
};

export default NavBar;
