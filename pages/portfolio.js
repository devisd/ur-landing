import Head from 'next/head';
import Image from 'next/image';
import ProjectsDescription from '../ui/Projects/ProjectsDescription/ProjectsDescription';
import { Project } from '../constants/constants';
import Hero from '../ui/Hero/Hero';
import Brief from '../ui/Brief/Brief';
import BriefContacts from '../components/BriefContacts/BriefContacts';

import styles from '../styles/pages/Portfolio.module.scss';

const Portfolio = () => {
  return (
    <>
      {/* <Head>
        <title>UR WEB | Portfolio</title>
      </Head> */}
      <div className={styles['portfolio__hero']}>
        <Hero
          text={'Create a startup of teamwork'}
          classNameTitle={styles['hero__title']}
          classNameDescr={styles['hero__description']}
          classNameBtn={styles['hero__btn']}
        />
      </div>
      <div className={styles['projects']}>
        <ul className={styles['projects__list']}>
          {Project.map(
            ({ alt, titleGray, titleBlue, subTitle, text, id, image }) => {
              return (
                <li key={id} className={styles['projects__item']}>
                  <Image
                    src={image}
                    alt={alt}
                    className={styles['projects__image']}
                    width={334}
                    height={203}
                    priority
                  />
                  <ProjectsDescription
                    titleGray={titleGray}
                    titleBlue={titleBlue}
                    subTitle={subTitle}
                    text={text}
                  />
                  <span
                    className={styles[`${id == 1 ? 'projects__border' : ''}`]}
                  ></span>
                </li>
              );
            }
          )}
        </ul>
      </div>
      <div>
        <Brief
          text={'Have a project? Contact us'}
          className={styles['brief']}
          classNameHeading={styles['brief__heading']}
        >
          <BriefContacts classNameContacts={styles['brief__contacts']} />
        </Brief>
      </div>
    </>
  );
};

export default Portfolio;
