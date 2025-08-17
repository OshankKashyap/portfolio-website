import React from 'react';

const ProjectCard = ({ title, description, details }) => {
  // Function to render detail items based on their type
  const renderDetail = (detail) => {
    if (detail.type === 'link') {
      return (
        <li key={detail.key}>
          <a
            href={detail.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-button"
            aria-label={`${detail.text} (opens in new tab)`}
          >
            {detail.text}
          </a>
        </li>
      );
    }
    return <li key={detail.key}>{detail.content}</li>;
  };

  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="project-details">
        {details.map(renderDetail)}
      </ul>
    </div>
  );
};

export default ProjectCard;