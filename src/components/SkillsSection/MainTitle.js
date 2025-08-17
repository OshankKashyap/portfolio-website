import React from 'react';

const MainTitle = ({ title }) => {
  return (
    <div className="main-title">
      <h2>{title}</h2>
      <div className="title-underline"></div>
    </div>
  );
};

export default MainTitle;