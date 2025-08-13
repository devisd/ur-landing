import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper';
import 'swiper/scss/pagination';
import 'swiper/scss';
import { results } from '../../../constants/constants';
import styles from '../../../styles/ui/Results/ResultsList.module.scss';

const ResultsList = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  if (!hydrated) {
    return null;
  }

  return (
    <div className={styles['results__container']}>
      <ul className={styles['results__list']}>
        <Swiper
          modules={[Pagination]}
          pagination={{
            el: `.${styles['swiper-pagination']}`,
            clickable: true,
            type: 'progressbar',
          }}
          effect
          speed={800}
          slidesPerView={1}
          loop
          className={styles['myswiper']}
          breakpoints={{
            375: {
              slidesPerView: 1,
              paceBetween: 10,
            },

            768: {
              slidesPerView: 2,
              paceBetween: 10,
            },

            1240: {
              slidesPerView: 3,
              spaceBetween: 8,
            },
            1600: {
              slidesPerView: 3,
              spaceBetween: 8,
            },
          }}
        >
          {results?.map(({ id, username, position, text, picture }) => {
            return (
              <SwiperSlide key={id} className={styles['swiperslide']}>
                {
                  <li className={styles['results__card']}>
                    <div className={styles['wrapper']}>
                      <div className={styles['image__wrapper']}>
                        <Image
                          src={picture}
                          width={48}
                          height={48}
                          alt={picture}
                        />
                      </div>
                      <div className={styles['user__wrapper']}>
                        <p className={styles['results__username']}>
                          {username}
                        </p>
                        <p
                          className={styles['results__position']}
                          style={{ color: `${position.color}` }}
                        >
                          {position.descr}
                        </p>
                      </div>
                    </div>
                    <p className={styles['results__text']}>{text}</p>
                  </li>
                }
              </SwiperSlide>
            );
          })}
          <div className={styles['swiper-pagination']}></div>
        </Swiper>
      </ul>
    </div>
  );
};

export default ResultsList;
