import React from 'react';

const Stats = ({ days, avg }) => {
  const happy = days.filter(d => d.mood === 'happy').length;
  const sad = days.filter(d => d.mood === 'sad').length;

  return (
    <div className="stats-container">
      <div className="stat-card happy-bg">
        <label>Happy Days</label>
        <h1>{happy}</h1>
      </div>
      <div className="stat-card sad-bg">
        <label>Sad Days</label>
        <h1>{sad}</h1>
      </div>
      <div className="stat-card avg-bg">
        <label>Average Score</label>
        <h1>{avg}</h1>
      </div>
    </div>
  );
};

export default Stats;