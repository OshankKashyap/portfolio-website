import React from 'react';
import ExperienceItem from './ExperienceItem';
import './ExperienceSection.css';

const ExperienceSection = () => {
  const experiences = [
    {
      company: "Meridian Solutions",
      position: "Helpdesk Intern",
      duration: "01/2025 - 06/2025",
      responsibilities: [
        "Delivered technical support for Microsoft 365, efficiently managing and resolving over 150 client support tickets related to Windows administration and configuration.",
        "Designed, tested, and deployed GPT-powered PowerShell scripts to automate customer data migration, reducing manual processing time by an estimated 50% and improving data accuracy. Iterated on prompts to handle various edge cases identified during testing.",
        "Conducted training sessions on secure usage of Microsoft 365 services, emphasizing data protection and secure collaboration practices."
      ]
    },
    {
      company: "Geeksforgeeks",
      position: "Technical Head",
      duration: "01/2022 - 01/2023",
      responsibilities: [
        "Led a pivotal role in driving technical initiatives at Geeks for Geeks DCE with a 15-person team, conducting workshops and training sessions to improve students' skill sets, resulting in a 30% increase in coding efficiency.",
        "Spearheaded technical initiatives at Geeks for Geeks DCE, orchestrating impactful workshops and training sessions that elevated fellow students' skill sets, resulting in a 40% increase in coding proficiency."
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="experience-content">
        <h2>Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <ExperienceItem
              key={index}
              company={exp.company}
              position={exp.position}
              duration={exp.duration}
              responsibilities={exp.responsibilities}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;