import Heading from '../../components/Heading';
import Tabs from '../../components/Tabs/Tabs';
import Stack from '../Technology/Stack/Stack';
import { Stacks } from '../../constants/constants';
import styles from '../../styles/ui/Technology/Technology.module.scss';

function Technology() {
  return (
    <div className={styles['technology']}>
      <Heading
        tag="h2"
        text="Technology stack is"
        className={styles['technology__heading']}
      />
      <Tabs title={['Frontend', 'Backend', 'Design']}>
        {Stacks?.map(el => {
          return <Stack key={el.id} descr={el.descr} stacks={el.stacks} />;
        })}
      </Tabs>
    </div>
  );
}

export default Technology;
