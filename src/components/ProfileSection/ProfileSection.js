import React from 'react';
import ProfilePicture from './ProfilePicture';
import PersonalInfo from './PersonalInfo';
import ContactInfo from './ContactInfo';
import './ProfileSection.css';
import profilePicture from '../../assets/images/profile-picture.png';

const ProfileSection = () => {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-content">
        <ProfilePicture path={profilePicture} />
        <div className="profile-info">
          <PersonalInfo />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;