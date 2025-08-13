import ProcessCardLaptop from './ProcessCardLaptop';
import styles from '../../../styles/ui/Process/ProcessLaptop/ProcessList.module.scss';

function ProcessListLaptop() {
  return (
    <>
      <ul className={styles['process__list']}>
        <ProcessCardLaptop />;
      </ul>
    </>
  );
}

export default ProcessListLaptop;
