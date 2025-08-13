import Link from 'next/link';
import Image from 'next/image';
import Author from './../../public/assets/author.png';
import TeamTracker from './../../public/assets/tt.png';
import CustomButton from '../../components/CustomButton/CustomButton';
import AbraMobile from '../../public/assets/web.png';

import styles from './../../styles/ui/Advertisement.module.scss';

const Advertisement = () => {
  return (
    <div className={styles['advertisement']}>
      <Link href="https://www.joompers.com/" target="_blank">
        <Image
          src={Author}
          alt="Picture of the author"
          className={styles['advertisement__author']}
          priority
        />
      </Link>
      <Link href="#">
        <Image
          src={TeamTracker}
          alt="Picture of TeamTracker"
          className={styles['advertisement__tt']}
          priority
        />
      </Link>
      <Link href="#">
        <Image
          src={AbraMobile}
          alt="Picture of Abra Mobile version"
          className={styles['advertisement__abra']}
          priority
        />
      </Link>

      <Link href="#brief" className={styles['button']}>
        <span className={styles['button__title']}>Your Project</span>
        <span className={styles['button__plus']}>+</span>
      </Link>
    </div>
  );
};

export default Advertisement;
