import React from 'react';
import Header from './components/Header/Header';
import ProfileSection from './components/ProfileSection/ProfileSection';
import SkillsSection from './components/SkillsSection/SkillsSection';
import ExperienceSection from './components/ExperienceSection/ExperienceSection';
import ProjectsSection from './components/ProjectsSection/ProjectsSection';
import Footer from './components/Footer/Footer';
import { ThemeProvider } from './contexts/ThemeContext';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <main>
          <ProfileSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
