import { useState } from 'react';

function App() {
  const [search, setSearch] = useState('');

  const documents = [
    'FSD-Node.pdf',
    'React-Notes.pdf',
    'JavaScript-Notes.pdf',
  ];

  const filteredDocuments = documents.filter((file) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '560px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>FSD Notes Portal</h2>
      <input
        type="text"
        placeholder="Search notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '8px 12px', marginBottom: '16px' }}
      />

      {filteredDocuments.length === 0 ? (
        <p>No matching notes found.</p>
      ) : (
        filteredDocuments.map((file) => (
          <p
            key={file}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
            }}
          >
            <span>{file}</span>
            <a href={`http://localhost:5000/files/${encodeURIComponent(file)}`}>
              Download
            </a>
          </p>
        ))
      )}
    </div>
  );
}

export default App;
