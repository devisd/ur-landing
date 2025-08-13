import React from 'react';
import Heading from '../../components/Heading';
import BenefitsList from './BenefitsList/BenefitsList';
import styles from '../../styles/ui/Benefits/Benefits.module.scss';


const Benefits = () => {
    return (

        <div className={styles.benefits}>
            <Heading className={styles.title} text={' We can help you'} tag={'h2'} />
            <BenefitsList deviceType={"desktop"} />
        </div>
    )
}

export default Benefits