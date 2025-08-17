import React from 'react';
import MainTitle from './MainTitle';
import SkillCategory from './SkillCategory';
import './SkillsSection.css';

const SkillsSection = () => {
  const skillsData = [
    {
      category: "Security",
      skills: ["Ethical Hacking", "OWASP Top 10", "Penetration Testing", "Vulnerability Assessment"]
    },
    {
      category: "Programming & Scripting",
      skills: ["Python", "Bash Scripting", "JavaScript"]
    },
    {
      category: "Operating Systems",
      skills: ["Linux (Ubuntu, RHEL/CentOS, Debian, OpenSUSE)", "Windows"]
    },
    {
      category: "Databases",
      skills: ["MongoDB", "MySQL"]
    },
    {
      category: "Cloud & DevOps",
      skills: ["Linode", "Basic Azure", "Docker"]
    },
    {
      category: "Networking",
      skills: ["Computer Networks", "Firewall Configuration"]
    },
    {
      category: "AI & Prompt Engineering",
      skills: ["Prompt Engineering", "LLM Applications"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-content">
        <MainTitle title="Skills" />
        <div className="skills-grid">
          {skillsData.map((category, index) => (
            <SkillCategory 
              key={index}
              category={category.category}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;