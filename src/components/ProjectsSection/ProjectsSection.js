import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectsSection.css';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Cloud-Hosted Application Server (Linode)",
      description: "Deployed and manage a public-facing Ubuntu server on Linode to host a containerized LLM application (OpenWebUI).",
      details: [
        "Hardened the server by configuring the UFW firewall to block all incoming connections and establishing a secure network mesh using Tailscale for private administrative access.",
        "Used Prometheus to monitor system and application metrics, enabling real-time performance tracking and proactive alerting for resource anomalies."
      ]
    },
    {
      title: "Linux CPU Optimizer",
      description: "This software automatically scales the processor frequency based on the CPU by continuously monitoring its usage.",
      details: [
        "When I implemented this software into the system, I was able to reduce power consumption by up to 35% when the system was idle, while also providing maximum performance when needed.",
        "Github Link: https://github.com/OshankKashyap/linux-cpu-optimizer"
      ]
    }
  ];

  // Function to render details with proper links
  const renderDetails = (details) => {
    return details.map((detail, index) => {
      // Check if the detail contains a GitHub link
      if (detail.includes('Github Link:')) {
        const url = detail.split('Github Link: ')[1];
        return {
          type: 'link',
          text: 'View on GitHub',
          url: url,
          key: index
        };
      }
      return {
        type: 'text',
        content: detail,
        key: index
      };
    });
  };

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="projects-content">
        <h2 id="projects-heading">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              details={renderDetails(project.details)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;