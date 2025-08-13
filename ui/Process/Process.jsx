import { useState, useEffect } from 'react';
import Heading from '../../components/Heading/Heading';
import OpenAllButton from '../../components/OpenAllButton/OpenAllButton';
import styles from '../../styles/ui/Process/Process.module.scss';
import ProcessListLaptop from './ProcessLaptop/ProcessListLaptop';
import ProcessListMobile from './ProcessMobile/ProcessListMobile';

export default function Process() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });

  return (
    <div className={styles['process']}>
      <div className={styles['process__top']}>
        <Heading
          tag="h2"
          text="Work process"
          className={styles['process__heading']}
        />
        <OpenAllButton
          href="/services"
          className={styles['process__btn']}
          title="Open all"
        ></OpenAllButton>
      </div>
      {width <= 1239 ? <ProcessListMobile /> : <ProcessListLaptop />}
    </div>
  );
}
