import { Platform } from 'react-native';

export default function DebugScreen() {
  console.log('✅ DebugScreen RENDERED - Platform:', Platform.OS);

  if (Platform.OS === 'web') {
    return (
      <html>
        <body
          style={{
            backgroundColor: '#000',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            margin: 0,
            fontFamily: 'Arial',
          }}
        >
          <h1 style={{ color: '#00FF00' }}>PURE HTML DEBUG</h1>
          <button
            onClick={() => {
              console.log('CLICKED!');
              alert('Button worked!');
            }}
            style={{
              backgroundColor: '#FF8800',
              color: 'white',
              padding: '20px 40px',
              fontSize: '18px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            TEST BUTTON
          </button>
        </body>
      </html>
    );
  }

  return <div>Mobile</div>;
}
