import { useState } from 'react';
import Image from 'next/image';
import NavBar from '../../components/NavBar';
import IconButton from '../../components/IconButton/IconButton';
import cn from 'classnames';
import styles from '../../styles/ui/Header.module.scss';
import SvgBurger from '../../components/Icon/Burger';
import Link from 'next/link';

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <>
      <header className={styles['header']}>
        <Link href={'/'} className={styles['header__logo']}>
          <Image src="../assets/UrLogo.svg" width={69} height={19} alt="logo" />
        </Link>
        <NavBar openMenu={openMenu} setOpenMenu={setOpenMenu} />

        <IconButton
          className={styles['button']}
          onClick={() => setOpenMenu(!openMenu)}
        >
          <SvgBurger
            className={cn(styles['button__top'], {
              [styles['button__top--open']]: openMenu,
            })}
          />
          <SvgBurger
            className={cn(styles['button__bottom'], {
              [styles['button__bottom--open']]: openMenu,
            })}
          />
        </IconButton>
      </header>
    </>
  );
};

export default Header;
