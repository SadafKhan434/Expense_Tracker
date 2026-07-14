import React from 'react';

const SubmitButton = ({ isLoading, isDisabled, text, loadingText }) => {
  return (
    <button
      type="submit"
      disabled={isDisabled || isLoading}
      style={{
        width: '100%',
        padding: '12px',
        backgroundColor: isDisabled || isLoading ? '#cccccc' : '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '16px',
        cursor: isDisabled || isLoading ? 'not-allowed' : 'pointer',
        fontWeight: 'bold'
      }}
    >
      {isLoading ? loadingText : text}
    </button>
  );
};

export default SubmitButton;
