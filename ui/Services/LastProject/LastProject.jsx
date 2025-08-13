import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Project } from '../../../constants/constants';
import ProjectsDescription from '../../Projects/ProjectsDescription/ProjectsDescription';
import styles from '../../../styles/ui/Services/LastProject.module.scss';
import Abra from '../../../public/assets/abra.png';
import AbraTop from '../../../public/assets/abra_top.png';
import AbraBottom from '../../../public/assets/abra_bottom.png';
import SvgWebsiteBlueLaptop from '../../../components/Icon/WebsiteBlueLaptop';

export default function LastProject() {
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
    <div className={styles['last-project']}>
      {width <= 1239 ? (
        <Image
          src={Abra}
          alt="Picture of Abra"
          className={styles['projects__image']}
          priority
        />
      ) : (
        <div className={styles['image__wrapper']}>
          <Image
            src={AbraTop}
            alt="Picture of Abra"
            className={styles['image__top']}
            priority
          />
          <Image
            src={AbraBottom}
            alt="Picture of Abra"
            className={styles['image__bottom']}
            priority
          />
        </div>
      )}

      <ProjectsDescription
        titleBlue={Project[0].titleBlue}
        subTitle={Project[0].subTitle}
        text={Project[0].text}
      >
        <SvgWebsiteBlueLaptop />
      </ProjectsDescription>
    </div>
  );
}
