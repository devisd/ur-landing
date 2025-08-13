import { useEffect, useState } from 'react';
import Heading from '../../../components/Heading/Heading';
import { ProcessInfo } from '../../../constants/constants';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper';
import 'swiper/scss';
import 'swiper/scss/autoplay';
import cn from 'classnames';

import styles from '../../../styles/ui/Process/ProcessMobile/ProcessListMobile.module.scss';

export default function ProcessListMobile() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  if (!hydrated) {
    return null;
  }
  return (
    <ul className={styles['swiper__wrapper']}>
      <Swiper
        breakpoints={{
          375: {
            width: 330,
            slidesPerView: 1.2,
          },
          768: {
            width: 600,
            slidesPerView: 2,
          },
          1239: {
            width: 600,
            slidesPerView: 2,
          },
        }}
        spaceBetween={40}
        loop
        autoplay={{ delay: 3000 }}
        modules={[Autoplay]}
      >
        {ProcessInfo.map(({ id, num, title, descr }) => {
          return (
            <SwiperSlide key={id}>
              {({ isActive }) => (
                <li
                  className={cn(
                    styles['process__card'],

                    isActive
                      ? styles['process__card--active']
                      : styles['process__card']
                  )}
                >
                  <div className={styles['process__top']}>
                    <Heading
                      text={title}
                      tag="h3"
                      className={styles['process__title']}
                    />
                    <span className={styles['process__num']}>{num}</span>
                  </div>
                  <p className={styles['process__descr']}>{descr}</p>
                </li>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>
    </ul>
  );
}
