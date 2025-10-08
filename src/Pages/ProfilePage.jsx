import React from 'react';
import ProfileCard from '../Components/ProfileCard';

const ProfilePage = () => {
  const profileData = {
    name: 'João Silva',
    age: 25,
    isStudent: true
  };

  return (
    <div>
      <h1>Página de Profile</h1>
      <ProfileCard 
        name={profileData.name} 
        age={profileData.age} 
        isStudent={profileData.isStudent} 
      />
    </div>
  );
};

export default ProfilePage;
