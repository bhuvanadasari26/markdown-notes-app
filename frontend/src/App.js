import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get('http://localhost:5000/notes');
    setNotes(res.data);
  };

  const addNote = async () => {
    await axios.post('http://localhost:5000/notes', { title, content });
    setTitle('');
    setContent('');
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();
  };

  return (
    <div style={{ display: 'flex', padding: '20px' }}>
      
      {/* Left Side */}
      <div style={{ width: '50%' }}>
        <h2>Create Note</h2>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <textarea
          rows="10"
          cols="40"
          placeholder="Write Markdown..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br /><br />
        <button onClick={addNote}>Save</button>

        <h3>Notes</h3>
        {notes.map((note) => (
          <div key={note.id}>
            <h4>{note.title}</h4>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* Right Side */}
      <div style={{ width: '50%', paddingLeft: '20px' }}>
        <h2>Preview</h2>
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>

    </div>
  );
}

export default App;