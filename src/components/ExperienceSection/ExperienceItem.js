import React from 'react';

const ExperienceItem = ({ company, position, duration, responsibilities }) => {
  return (
    <div className="experience-item">
      <div className="experience-header">
        <h3 className="experience-company">{company}</h3>
        <span className="experience-duration">{duration}</span>
      </div>
      <div className="experience-position">{position}</div>
      <ul className="experience-responsibilities">
        {responsibilities.map((responsibility, index) => (
          <li key={index}>{responsibility}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceItem;