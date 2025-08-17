import React from 'react';

const SkillCategory = ({ category, skills }) => {
  return (
    <div className="skill-category">
      <h3>{category}</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCategory;