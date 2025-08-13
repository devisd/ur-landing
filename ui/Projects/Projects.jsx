import Image from 'next/image';
import ProjectsDescription from './ProjectsDescription/ProjectsDescription';
import Heading from '../../components/Heading';
import OpenAllButton from '../../components/OpenAllButton';
import styles from '../../styles/ui/Projects/Projects.module.scss';
import { Project } from '../../constants/constants';

const Projects = () => {
  return (
    <div className={styles['projects']}>
      <div className={styles['heading']}>
        <Heading
          tag="h2"
          text="Our projects"
          className={styles['heading__title']}
        />
        <OpenAllButton
          href={'/portfolio'}
          title={'Open all'}
          className={styles['heading__button']}
        />
      </div>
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
  );
};

export default Projects;
