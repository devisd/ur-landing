import PropTypes from 'prop-types';
import styles from '../../../styles/ui/Projects/ProjectsDescription.module.scss';
import Image from 'next/image';
const ProjectsDescription = ({ titleGray, titleBlue, subTitle, text }) => {
  return (
    <div className={styles['description']}>
      <div className={styles['description__header']}>
        <div className={styles['title']}>
          <h3 className={styles['title__gray']}>
            {titleGray}
            <span className={styles['title__blue']}>{titleBlue}</span>
          </h3>
          <Image
            src="../assets/websiteblue.svg"
            width={20}
            height={20}
            alt="website icon"
            className={styles['title__icon']}
          />
        </div>
        <h4 className={styles['subtitle']}>{subTitle}</h4>
      </div>
      <p className={styles['description__text']}>{text}</p>
    </div>
  );
};

ProjectsDescription.prototype = {
  titleGray: PropTypes.string,
  titleBlue: PropTypes.string,
  subTitle: PropTypes.string,
  text: PropTypes.string,
};

ProjectsDescription.defaultProps = {
  titleGray: '',
  titleBlue: '',
  subTitle: '',
  text: '',
};

export default ProjectsDescription;
