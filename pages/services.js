import { useEffect, useState } from 'react';
import Head from 'next/head';
import Heading from '../components/Heading';
import Hero from '../ui/Hero/Hero';
import styles from '../styles/pages/Services.module.scss';
import ColorTitle from '../components/ColorTitle/ColorTitle';
import Join from '../ui/Services/Join/Join';
import Brief from '../ui/Brief/Brief';
import BriefContacts from '../components/BriefContacts/BriefContacts';
import LastProject from '../ui/Services/LastProject/LastProject';
import ProceedMobile from '../ui/Services/Proceed/ProceedMobile';
import ProceedDesktop from '../ui/Services/Proceed/ProceedDesktop';

const Services = () => {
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
        <title>UR WEB | Services</title>
      </Head> */}
      <Hero
        classNameDescr={styles['services__heading']}
        classNameBtn={styles['services__btn']}
        classNameTitle={styles['services__title']}
        className={styles['services']}
        text="MVP Development for Startups"
      />
      <Join />
      <ColorTitle className={styles['services__blue-title']}>
        <Heading
          text={'How we will proceed'}
          className={styles['services__title']}
          tag="h2"
        ></Heading>
      </ColorTitle>
      {width <= 1239 ? <ProceedMobile /> : <ProceedDesktop />}
      <ColorTitle className={styles['services__dark-title']}>
        <Heading
          text={'Last Project'}
          className={styles['services__title']}
          tag="h2"
        ></Heading>
      </ColorTitle>
      <LastProject />
      <Brief
        tag="h3"
        text="Have a project? Contact us"
        classNameHeading={styles['services-brief__title']}
        className={styles['services__brief']}
      >
        <BriefContacts classNameContacts={styles['services__brief-contacts']} />
      </Brief>
    </>
  );
};

export default Services;
