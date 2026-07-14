import React from 'react';

const InputField = ({ label, id, type, value, onChange, placeholder }) => {
  return (
    <div style={{ marginBottom: '15px' }}>
      <label htmlFor={id} style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '14px', color: '#444' }}>
        {label} <span style={{ color: '#d93025' }}>*</span>
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          boxSizing: 'border-box',
          fontSize: '14px'
        }}
      />
    </div>
  );
};

export default InputField;
