import { useState } from 'react';
import axios from 'axios';
import styles from '../../styles/components/Form.module.scss';

const Form = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    try {
      axios.post(`${process.env.NEXT_PUBLIC_SENDMAIL_HOST}`, {
        email,
        message,
      });
    } catch (error) {
      console.log(error);
    }

    setEmail('');
    setMessage('');
  };

  return (
    <form className={styles['form']} autoComplete="off" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        name="email"
        value={email}
        className={styles['form__email']}
        onChange={e => setEmail(e.target.value)}
      />
      <textarea
        name="message"
        cols="30"
        rows="10"
        value={message}
        placeholder="What is your idea?"
        className={styles['form__textarea']}
        onChange={e => setMessage(e.target.value)}
      ></textarea>
      <div className={styles['button']}>
        <button type="submit" className={styles['button__send']}>
          Send
        </button>
      </div>
    </form>
  );
};

export default Form;
