import React, { useState } from 'react';

const AddDay = ({ onSave }) => {
  const [data, setData] = useState({
    date: new Date().toISOString().split('T')[0],
    mood: 'happy',
    score: 5,
    note: ''
  });

  return (
    <div className="form-wrapper">
      <div className="form-inner-card">
        <h3>Add New Day</h3>
        <input type="date" value={data.date} onChange={e => setData({...data, date: e.target.value})} />
        
        <select value={data.mood} onChange={e => setData({...data, mood: e.target.value})}>
          <option value="happy">😊 Happy</option>
          <option value="neutral">😐 Neutral</option>
          <option value="sad">😢 Sad</option>
        </select>

        <div className="score-input-group">
          <label>Score: {data.score}</label>
          <input type="range" min="1" max="10" value={data.score} onChange={e => setData({...data, score: e.target.value})} />
        </div>

        <textarea placeholder="What happened today?" value={data.note} onChange={e => setData({...data, note: e.target.value})}></textarea>
        
        <button className="submit-btn" onClick={() => onSave(data)}>Save Day</button>
      </div>
    </div>
  );
};

export default AddDay;