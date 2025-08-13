import { Link } from 'next-scroll';
import { benefitsDescr } from '../../../constants/constants';
import styles from '../../../styles/ui/Benefits/LaptopBenefits.module.scss';
import PropTypes from 'prop-types';

const LaptopBenefits = () => {
  return (
    <div className={styles['laptop__wrapper']}>
      {benefitsDescr?.map(({ id, title, text }) => {
        return (
          <li className={styles['list__card--laptop']} key={id}>
            <h2 className={styles['list__title--laptop']}>{title}</h2>
            <div className={styles['list__text--wrapper']}>
              <p className={styles['list__text--laptop']}>{text}</p>
            </div>
            <Link
              to="footer"
              className={styles['list__button--laptop']}
              title={'Contact us'}
            >
              Contact us
            </Link>
          </li>
        );
      })}
    </div>
  );
};

LaptopBenefits.propTypes = {
  benefitsDescr: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    })
  ),
};

export default LaptopBenefits;
