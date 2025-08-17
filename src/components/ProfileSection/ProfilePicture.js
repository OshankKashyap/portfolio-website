import React from 'react';

const ProfilePicture = ({ path }) => {
  return (
    <div className="profile-picture">
      {path ? (
        <img src={path} alt="Profile" className="profile-image" />
      ) : (
        <div className="profile-image-placeholder">
          {/* In a real application, you would use an actual image */}
          <span>Profile Picture</span>
        </div>
      )}
    </div>
  );
};

export default ProfilePicture;