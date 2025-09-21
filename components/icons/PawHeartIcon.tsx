
import React from 'react';

const PawHeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      clipRule="evenodd"
    />
    <g transform="translate(6.5, 7.5) scale(0.35)" fill="#fff">
      <path d="M12 2C9.25 2 7 4.25 7 7c0 1.5.67 2.85 1.75 3.75C7.25 11.5 5 13.75 5 16.5V19h14v-2.5c0-2.75-2.25-5-3.75-5.75C16.33 9.85 17 8.5 17 7c0-2.75-2.25-5-5-5zm-3.5 5c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5S8.5 8.93 8.5 7zM5.5 17.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm13 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5z" />
    </g>
  </svg>
);

export default PawHeartIcon;
