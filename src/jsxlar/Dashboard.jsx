import React from 'react';

const Dashboard = ({ days, avg, onDelete }) => {
  return (
    <div className="dashboard-container">
      <h2 className="avg-score-text">Average Score: {avg}</h2>
      <div className="grid">
        {days.map((day) => (
          <div key={day.id} className="card">
            <div className="card-header">
              {/* Holat rangi (nuqta) */}
              <div 
                className="status-dot" 
                style={{ 
                  backgroundColor: day.mood === 'happy' ? '#22c55e' : 
                                   day.mood === 'sad' ? '#ef4444' : '#f59e0b' 
                }}
              ></div>
              
              {/* O'chirish tugmasi - qizil narsa */}
              <button 
                className="delete-icon" 
                onClick={() => onDelete(day.id)}
                title="O'chirish"
              >
                ×
              </button>
            </div>
            
            <h3 className="card-date">{day.date}</h3>
            <p className="card-score-label">Score: {day.score}</p>
            <p className="card-note-text">{day.note || "No notes added."}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;