import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from '../../styles/components/Tabs.module.scss';

const Tabs = ({ children, title }) => {
  const [currentTab, setCurrentTab] = useState(title[0]);
  const [active, setActive] = useState(0);
  const tabs = title;

  const handleTabClick = e => {
    setCurrentTab(e);
  };
  return (
    <div>
      <div className={styles.tabs}>
        {tabs?.map((tab, i) => (
          <button
            className={
              active !== i
                ? `${styles.tabs__btn}`
                : `${styles.tabs__btn} ${styles.active}`
            }
            key={i}
            id={tab.i}
            disabled={currentTab === tab.i}
            onClick={() => {
              handleTabClick(tab);
              setActive(i);
            }}
          >
            {title[i]}
          </button>
        ))}
      </div>
      <div>
        {tabs.map((tab, i) => (
          <div key={i}>
            {currentTab === `${tab}` && <div>{children[i]}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

Tabs.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.array.isRequired,
};

Tabs.defaultProps = {
  title: '',
};

export default Tabs;
