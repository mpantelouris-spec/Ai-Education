import React from 'react';

export default function WrenCharacter({ state = 'happy', dialogue = '', size = 'medium' }) {
  const wrenEmotions = {
    happy: { color: '#7F77DD', mouth: '😊', eyes: '●●' },
    curious: { color: '#F5A8D4', mouth: '🤔', eyes: '◯◯' },
    confused: { color: '#FFB85C', mouth: '😕', eyes: '❓' },
    excited: { color: '#7F77DD', mouth: '😄', eyes: '◉◉' }
  };

  const emotion = wrenEmotions[state] || wrenEmotions.happy;

  return (
    <div className={`wren-character wren-${size}`}>
      <div className="wren-body" style={{ backgroundColor: emotion.color }}>
        <div className="wren-head">
          <span className="wren-eyes">{emotion.eyes}</span>
          <span className="wren-mouth">{emotion.mouth}</span>
        </div>
        <div className="wren-body-main"></div>
        <div className="wren-wave">👋</div>
      </div>
      {dialogue && <div className="wren-speech">{dialogue}</div>}
    </div>
  );
}
