import React from 'react';
import styles from '../../../styles/ui/Services/Join.module.scss';
import Heading from '../../../components/Heading';
import JoinList from './JoinList';

function Join() {
  return (
    <div className={styles['join']}>
      <Heading
        tag="h2"
        text="We can join the project at any stage"
        className={styles['join__title']}
      />
      <JoinList />
    </div>
  );
}

export default Join;
