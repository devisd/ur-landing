import React from 'react';
import Heading from '../../components/Heading';
import ResultsList from './ResultsList/ResultsList';
import styles from '../../styles/ui/Results/Results.module.scss';

const Results = () => {
    return (
        <div className={styles['results']}>
            <Heading className={styles['results__title']} text={'Working for results'} tag={'h2'} />
            <ResultsList />
        </div>
    )
}

export default Results