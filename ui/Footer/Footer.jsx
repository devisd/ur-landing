import Image from 'next/image';
import Link from 'next/link';
import { NavigationFooter, Social } from '../../constants/constants';
import styles from '../../styles/ui/Footer/Footer.module.scss';
import FooterContact from './FooterContact/FooterContact';
import FooterNav from './FooterNav/FooterNav';

const Footer = () => {
  const NAMEWEBSITE = '2023@urweb.com';
  return (
    <>
      <footer className={styles['footer']} id="footer">
        <div className={styles['footer__top']}>
          <Link href={'/'} className={styles['footer__logo']}>
            <Image
              src="../assets/UrLogo.svg"
              width={69}
              height={19}
              alt="logo"
              className={styles['footer__svg']}
            />
          </Link>
          <div className={styles['footer__wrapper']}>
            <div className={styles['footer__left']}>
              <FooterNav
                title="navigation"
                type={NavigationFooter}
                className={styles['footer__nav']}
              />
              <FooterNav
                title="social"
                type={Social}
                className={styles['footer__social']}
              />
            </div>
            <FooterContact title="contact" />
          </div>
        </div>

        <Link href={'#'} className={styles['footer__link']}>
          {NAMEWEBSITE}
        </Link>
      </footer>
    </>
  );
};

export default Footer;
