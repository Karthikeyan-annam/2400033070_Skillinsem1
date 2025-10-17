// src/components/Card.jsx
import React from 'react';

const Card = (props) => {
  const cardStyle = {
    border: '1px solid #ccc',
    padding: '16px',
    borderRadius: '8px',
    maxWidth: '400px',
    margin: '10px auto',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
  };

  return <div style={cardStyle}>{props.children}</div>;
};

export default Card;
