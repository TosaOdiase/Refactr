'use client';
import '../styles/globals.css';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="font-readex text-5xl font-bold" style={{ color: 'var(--color-primary)' }}>
        Drop your file to transform it
      </h1>
      <button 
        className="flex items-center justify-center w-10 h-10 rounded-full mt-4 pb-1.5"
        style={{
            backgroundColor: 'var(--color-tertiary)',
            color: 'var(--color-primary)',
            fontSize: '2rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
        }}
        onClick={() => {
          console.log('Button clicked');
        }}
      >
        +
      </button>
    </div>
  );
}
