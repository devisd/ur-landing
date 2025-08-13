import ProceedList from './ProceedList';
import SvgLineBlueMobile from '../../../components/Icon/LineBlueMobile.js';
import SvgLineGreenMobile from '../../../components/Icon/LineGreenMobile.js';
import SvgLineRedMobile from '../../../components/Icon/LineRedMobile.js';
import styles from '../../../styles/ui/Services/ProceedMobile.module.scss';

export default function ProceedMobile() {
  return (
    <div className={styles['proceed-mobile__wrapper']}>
      <div className={styles['svg__blue']}>
        <SvgLineBlueMobile />
      </div>
      <div className={styles['svg__red']}>
        <SvgLineRedMobile />
      </div>
      <div className={styles['svg__green']}>
        <SvgLineGreenMobile />
      </div>

      <ProceedList></ProceedList>
    </div>
  );
}
