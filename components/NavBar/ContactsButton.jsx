import { Link } from 'next-scroll';
import styles from '../../styles/components/NavBar.module.scss';

export default function ContactsButton(onClick) {
  return (
    <>
      <Link
        to="footer"
        className={styles['navbar__link']}
        onClick={onClick}
        offset={100}
        duration={300}
      >
        Contacts
      </Link>
    </>
  );
}
