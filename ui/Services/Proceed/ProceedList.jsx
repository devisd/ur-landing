import styles from '../../../styles/ui/Services/ProceedList.module.scss';
import ProceedCard from './ProceedCard';

export default function ProceedList() {
  return (
    <ul className={styles['proceed-info']}>
      <ProceedCard
        classNameCard={styles['blue__section']}
        classNameRight={styles['blue__right']}
        color="#1ABCFE"
        num="1"
        text="Collaboratively discuss the requirements"
        descr="Define tasks, goals, and a desired outcome."
      ></ProceedCard>
      <ProceedCard
        classNameCard={styles['red__section']}
        classNameCircle={styles['red__circle']}
        classNameRight={styles['red__right']}
        color="#FA4953"
        num="2"
        text="Conduct Discovery, draft Technical specification"
        descr="The Business Analyst will work through the key issues with you: “Who
            are the potential users?”, “What capabilities does each user need?”,
            etc. "
        descrTwo="Based on the available info, our developers will estimate the
            duration of work. Finally, you will receive a detailed table of
            tasks with an estimation of each task in hours."
        descrThree="Our designer will
            make service prototypes as requested. This will help to work through
            the non-obvious issues, make sure that we understood the task
            correctly and did not miss a single thing. You will review the
            content and modify it if necessary. Based on the prototypes the
            developers will estimate the outstanding scope of work and
            prioritize the functions of the future service more precisely."
      ></ProceedCard>
      <ProceedCard
        classNameCard={styles['green__section']}
        classNameCircle={styles['green__circle']}
        classNameRight={styles['green__right']}
        color="#0EAF75"
        num="3"
        text="Coordinate the cost and work format"
        descr="Define the most comfortable way of communication and payment.
             will tell you more about each one. "
        descrTwo="Introduce you to the project manager and developers. The cost of
            each developer in our team depends on the level of knowledge on the
            development map, the manager"
        descrThree="We will define the terms and results you will get."
      ></ProceedCard>
      <ProceedCard
        classNameCard={styles['yellow__section']}
        classNameCircle={styles['yellow__circle']}
        classNameRight={styles['yellow__right']}
        color="#FFAE11"
        num="4"
        text="Sum up and start the development"
        descr="While we`re taking stock, our developers will have everything set up
            and start making things happen."
        descrTwo="The Project Manager will be in touch
            with you end to end."
      ></ProceedCard>
    </ul>
  );
}
