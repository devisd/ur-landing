import PropTypes from 'prop-types';
import Header from '../../ui/Header/Header';
import Footer from '../../ui/Footer/Footer';

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

Layout.prototype = {
  children: PropTypes.element.isRequired,
};

export default Layout;
