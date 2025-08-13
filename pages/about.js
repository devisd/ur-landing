import Head from 'next/head';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Hero from '../ui/Hero/Hero';
import Brief from '../ui/Brief/Brief';
import BriefContacts from '../components/BriefContacts/BriefContacts';
import ColorTitle from '../components/ColorTitle';
import HeroDesktop from '../public/assets/hero.png';
import HeroMobile from '../public/assets/hero_mobile.png';
import { Team } from '../constants/constants';

import styles from '../styles/pages/AboutUs.module.scss';

const About = () => {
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
        <title>UR WEB | About Us</title>
      </Head> */}
      <Hero
        text={'We Love what we Do'}
        descr={
          'UR. is a software company with up to 60 developers and designers in team. We are focused on working with startups'
        }
        className={styles['hero']}
        classNameTitle={'hero__title'}
        classNameDescr={styles['hero__description']}
        classNameBtn={styles['hero__btn']}
      />
      <Image
        src={width >= 1240 ? HeroDesktop : HeroMobile}
        alt="Picture of Doors"
        className={styles['hero__image']}
        priority
      />
      <h2 className={styles['mission-title']}>
        The mission of UR.: to satisfy both developers and users of products
      </h2>
      <div className={styles['color-container']}>
        <ColorTitle className={styles['color-title']}>
          <p className={styles['color-title__text']}>
            The core team consists of experienced worked at EPAM, Luxsoft, Sber,
            Yandex etc. and talented developers who are inspired by the future
            and are ready to bring it closer. Our people are experienced in
            various technologies from web to blockchain development.
          </p>
        </ColorTitle>
      </div>
      <div className={styles['team']}>
        <h2 className={styles['team__title']}>Management & Our Team</h2>
        <div className={styles['team__container']}>
          <ul className={styles['team__list']}>
            {Team.map(el => {
              return (
                <li key={el.id} className={styles['team__item']}>
                  <Image
                    src={width >= 1240 ? el.largeImage : el.mobileImage}
                    alt={`${el.position}`}
                    className={styles['team__image']}
                    width={515}
                    height={400}
                    priority
                  />
                  <div className={styles['description']}>
                    <h3 className={styles['description__title']}>
                      {el.position}
                    </h3>
                    <p className={styles['description__name']}>{el.name}</p>
                  </div>
                </li>
              );
            })}
            <li className={styles['team__item']}>
              <button type="button" className={styles['team__button']}>
                Our team + 60 developers, designers etc
              </button>
            </li>
          </ul>
        </div>
      </div>
      <Brief
        tag="h2"
        text={'Have a project? Contact us'}
        className={styles['brief']}
        classNameHeading={styles['brief__heading']}
      >
        <BriefContacts classNameContacts={styles['brief__contacts']} />
      </Brief>
    </>
  );
};

export default About;
