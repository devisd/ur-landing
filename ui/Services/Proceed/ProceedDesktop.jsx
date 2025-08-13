import React from 'react';
import ProceedList from './ProceedList';
import SvgLineBlueDesktop from '../../../components/Icon/LineBlueDesktop.js';
import SvgLineGreenDesktop from '../../../components/Icon/LineGreenDesktop.js';
import SvgLineRedDesktop from '../../../components/Icon/LineRedDesktop.js';
import styles from '../../../styles/ui/Services/ProceedDesktop.module.scss';

export default function ProceedDesktop() {
  return (
    <div className={styles['proceed-desktop__wrapper']}>
      <div className={styles['svg__blue']}>
        <SvgLineBlueDesktop />
      </div>
      <div className={styles['svg__red']}>
        <SvgLineRedDesktop />
      </div>
      <div className={styles['svg__green']}>
        <SvgLineGreenDesktop />
      </div>
      <ProceedList></ProceedList>
    </div>
  );
}
