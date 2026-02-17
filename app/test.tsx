import React, { useEffect, useState } from 'react';

export default function TestScreen() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('✅ Component mounted');
    return () => console.log('❌ Component unmounted');
  }, []);

  useEffect(() => {
    console.log('Count changed to:', count);
  }, [count]);

  const onClick = () => {
    console.log('🔴 BUTTON CLICKED - current count:', count);
    setCount(count + 1);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#000',
        fontFamily: 'Arial',
        // removed `gap` (and invalid px unit) for RN compatibility
      }}
    >
      <h1 style={{ color: '#00FF00', fontSize: '48px', margin: '0' }}>
        ✅ PURE REACT TEST
      </h1>

      <p style={{ color: '#FFFFFF', fontSize: '32px', margin: '0' }}>
        Count: {count}
      </p>

      <button
        onClick={onClick}
        onMouseDown={() => console.log('MOUSE DOWN')}
        onMouseUp={() => console.log('MOUSE UP')}
        style={{
          backgroundColor: '#FF8800',
          color: 'white',
          padding: '30px 60px',
          fontSize: '24px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        CLICK ME - ({count})
      </button>

      <p style={{ color: '#FFD700', fontSize: '16px' }}>Open DevTools console to see logs</p>
    </div>
  );
}
