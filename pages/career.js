import Head from 'next/head';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Hero from '../ui/Hero/Hero';
import Brief from '../ui/Brief/Brief';
import BriefContacts from '../components/BriefContacts/BriefContacts';
import DoorsMobile from '../public/assets/doors_mobile.png';
import Doors from '../public/assets/doors.png';

import styles from '../styles/pages/Career.module.scss';

const Career = () => {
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
    <>
      {/* <Head>
        <title>UR WEB | Career</title>
      </Head> */}
      <Hero
        text={'Work with us'}
        className={styles['hero']}
        classNameTitle={styles['hero__title']}
        classNameDescr={styles['hero__descr']}
        classNameBtn={styles['hero__btn']}
      />
      <div className={styles['career']}>
        <h2 className={styles['career__title']}>
          Experienced developers and designers choose to work with us because we
          only work on big projects that improve the user experience and bring a
          cool future closer by developing on the most modern technology stack.
        </h2>
        <Image
          src={width >= 1240 ? Doors : DoorsMobile}
          alt="Picture of Doors"
          className={styles['career__image']}
          priority
        />
        <p className={styles['career__description']}>
          We have our own training available to company employees who want to
          change area of work or just try something new. Training takes place
          under the guidance of experienced mentors. Areas of study: front-end
          and back-end development, QA, blockchain development and design. Web
          development training is also available to an external audience
        </p>
      </div>

      <Brief
        text={'Have a project? Contact us'}
        className={styles['brief']}
        classNameHeading={styles['brief__heading']}
      >
        <BriefContacts classNameContacts={styles['brief__contacts']} />
      </Brief>
    </>
  );
};

export default Career;
