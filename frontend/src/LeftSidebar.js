import React from 'react';

const LeftSidebar = () => {
  return (
    <div style={{ width: '20%', borderRight: '1px solid #ccc' }}>
      <h2>Navigation</h2>
      <ul>
        <li>Vitals</li>
        <li>Meds</li>
        <li>Reports</li>
        <li>Chat</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default LeftSidebar;
