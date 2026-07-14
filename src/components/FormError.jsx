import React from 'react';

const FormError = ({ message }) => {
  if (!message) return null;
  return (
    <div style={{
      backgroundColor: '#fce8e6',
      color: '#c5221f',
      padding: '10px',
      borderRadius: '4px',
      marginBottom: '15px',
      fontSize: '14px',
      border: '1px solid #fad2cf',
      textAlign: 'left'
    }}>
      ⚠️ {message}
    </div>
  );
};

export default FormError;
