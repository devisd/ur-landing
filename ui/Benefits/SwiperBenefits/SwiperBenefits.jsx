import { Link } from 'next-scroll';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper';
import { useEffect, useState } from 'react';
import 'swiper/scss/pagination';
import 'swiper/scss';
import { benefitsDescr } from '../../../constants/constants';
import styles from '../../../styles/ui/Benefits/SwiperBenefits.module.scss';
import PropTypes from 'prop-types';

const SwiperBenefits = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  if (!hydrated) {
    return null;
  }
  return (
    <>
      <div className={styles['swiper__wrapper']}>
        <div className={styles['swiper-pagination-up']}></div>
        <Swiper
          breakpoints={{
            375: {
              width: 330,
              slidesPerView: 1.2,
            },
            768: {
              width: 600,
              slidesPerView: 2,
              pagination: false,
            },
          }}
          modules={[Pagination, Autoplay]}
          spaceBetween={40}
          loop
          autoplay={{ delay: 3000 }}
          pagination={{
            el: `.${styles['swiper-pagination-up']}`,
            clickable: true,
            type: 'fraction',
          }}
          onSlideChange={(a, b) => {}}
        >
          {benefitsDescr?.map(({ id, title, text }) => {
            return (
              <SwiperSlide key={id}>
                {({ isActive }) => (
                  <li
                    className={
                      isActive
                        ? styles['list__card--active']
                        : styles['list__card']
                    }
                  >
                    <h2 className={styles['list__title']}>{title}</h2>

                    <div className={styles['list__bottom']}>
                      <p className={styles['list__text']}>{text}</p>
                      {isActive && (
                        <Link
                          to="footer"
                          title={'Contact us'}
                          className={styles['list__button']}
                        >
                          Contact us
                        </Link>
                      )}
                    </div>
                  </li>
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
};

SwiperBenefits.propTypes = {
  benefitsDescr: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    })
  ),
};

export default SwiperBenefits;
