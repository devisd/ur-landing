import * as React from 'react';
const SvgBurger = props => (
  <svg
    width={36}
    height={6}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path fill="#fff" d="M0 0h36v6H0z" />
  </svg>
);
export default SvgBurger;
