import React from 'react';

const RegisteredList = ({ users }) => {
  return (
    <div className="list-container">
      <h2>📋 Blog's Registered</h2>
      {users.length === 0 ? (
        <p>No registrations yet.</p>
      ) : (
        users.map((user, index) => (
          <div key={index} className="user-card">
            <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
            <p><strong>Email:</strong> 📧 {user.email}</p>
            <p><strong>Phone:</strong> 📱 {user.phone}</p>
            <p><strong>DOB:</strong> 🎂 {user.dob}</p>
            <p><strong>Department:</strong> 🏫 {user.department}</p>
            <p><strong>Description:</strong> 🗒️ {user.description}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default RegisteredList;