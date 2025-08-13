import React from 'react'
import SwiperBenefits from '../SwiperBenefits';
import LaptopBenefits from '../LaptopBenefits';
import styles from '../../../styles/ui/Benefits/BenefitsList.module.scss';



const BenefitsList = () => {

    return (
        <ul className={styles.list}>
            <SwiperBenefits />
            <LaptopBenefits />
        </ul>
    )
}





export default BenefitsList;