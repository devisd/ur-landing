import Head from 'next/head';
import Advertisement from '../ui/Advertisement';
import Brief from '../ui/Brief/Brief';
import Hero from '../ui/Hero';
import Projects from '../ui/Projects/Projects';
import Technology from '../ui/Technology/Technology';
import Process from '../ui/Process/Process';
import Benefits from '../ui/Benefits/Benefits';
import Results from '../ui/Results/Results';
import Form from '../components/Form/Form';
import 'swiper/css/bundle';

const Home = () => {
  return (
    <>
      <Head>
        <title>UR dev — Development teams</title>
        <meta
          name="description"
          content="Our team of skilled developers, designers and engineers work tirelessly to create cutting-edge software applications that are user-friendly, scalable and reliable We’re developing a mobile app, a web-based platform, a decentralised app or a complex enterprise solution"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.urdev.solutions/" />
        <meta property="og:title" content="UR dev — Development teams" />
        <meta
          property="og:description"
          content="Our team of skilled developers, designers and engineers work tirelessly to create cutting-edge software applications that are user-friendly, scalable and reliable We’re developing a mobile app, a web-based platform, a decentralised app or a complex enterprise solution"
        />
        <meta property="og:image" content="/assets/urdev.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="768" />
        <meta property="og:image:height" content="416" />
      </Head>
      <Hero
        descr="We will help you with the development of mobile applications, web platforms, crm systems, startup, etc."
        text={' We are development team'}
      />
      <Advertisement />
      <Benefits />
      <Technology />
      <Projects />
      <Process />
      <Results />
      <Brief
        tag="h2"
        text="Leave your idea for starting the project"
        id="#brief"
      >
        <Form />
      </Brief>
    </>
  );
};
export default Home;
