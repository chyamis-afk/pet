import React from 'react';

const HomeHeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    {...props}
  >
    <path d="M12 3L4 9v12h16V9l-8-6zm4 13h-3v-3c0-1.1-.9-2-2-2s-2 .9-2 2v3H6v-6.32l6-4.5 6 4.5V16z"/>
    <path d="M12 10.41l-1.06-1.06c-1.95-1.95-5.12-1.95-7.07 0s-1.95 5.12 0 7.07l1.06 1.06L12 24l7.07-7.07 1.06-1.06c1.95-1.95 1.95-5.12 0-7.07s-5.12-1.95-7.07 0L12 10.41z" transform="matrix(.4 0 0 .4 7.2 9.5)"/>
  </svg>
);

export default HomeHeartIcon;
