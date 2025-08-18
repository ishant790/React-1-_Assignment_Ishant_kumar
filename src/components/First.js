import React, { useState } from 'react';
import '../First.css'; 
const First = () => {
  const [selectedLocation, setSelectedLocation] = useState('');

  const locations = ['Chennai', 'Bangalore', 'Mumbai', 'Delhi'];
  const flowers = ['Rose', 'Lily', 'Tulip', 'Sunflower', 'Jasmine'];

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
  };

  return (
    <div className="first-container">
      <h2>Creating the Nursery Page</h2>
      <p>Welcome to our beautiful nursery! Explore our wide variety of flowers and plants.</p>
      
      <div className="location-selector">
        <label htmlFor="location">Select your location: </label>
        <select 
          id="location" 
          value={selectedLocation} 
          onChange={handleLocationChange}
        >
          <option value="">-- Select --</option>
          {locations.map((location, index) => (
            <option key={index} value={location}>{location}</option>
          ))}
        </select>
      </div>
      
      <div className="flower-list">
        <h3>Our Flowers:</h3>
        <ul>
          {flowers.map((flower, index) => (
            <li key={index}>{flower}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default First;