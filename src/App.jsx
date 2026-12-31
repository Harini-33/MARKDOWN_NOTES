
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {

  // Load saved notes from Local Storage
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("notes")) || [];
    } catch {
      return [];
    }
  });

  // Selected note
  const [selectedId, setSelectedId] = useState(null);

  // Find selected note
  const selectedNote = notes.find(
    note => note.id === selectedId
  );

  // Save notes whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Create new note
  function createNote() {

    const newNote = {
      id: Date.now().toString(),
      title: "Untitled Note",
      body: ""
    };

    setNotes(oldNotes => [newNote, ...oldNotes]);
    setSelectedId(newNote.id);
  }

  // Update note
  function updateNote(key, value) {

    setNotes(oldNotes =>
      oldNotes.map(note =>
        note.id === selectedId
          ? { ...note, [key]: value }
          : note
      )
    );
  }

  // Delete note
  function deleteNote(id) {

    setNotes(oldNotes =>
      oldNotes.filter(note => note.id !== id)
    );

    if (selectedId === id) {
      setSelectedId(null);
    }
  }

  return (

    <div className="app-container">

      {/* Sidebar */}

      <aside className="sidebar">

        <h2>📝 My Notes</h2>

        <button className="add-btn" onClick={createNote}>
          + Create New Note
        </button>

        <div className="notes-list">

          {notes.map(note => (

            <div
              key={note.id}
              className={
                selectedId === note.id
                  ? "note-item active"
                  : "note-item"
              }
            >

              <span onClick={() => setSelectedId(note.id)}>
                {note.title || "Untitled Note"}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteNote(note.id)}
                title="Delete note"
              >
                🗑️
              </button>

            </div>

          ))}

        </div>

      </aside>

      {/* Main Editor */}

      <main className="editor">

        {selectedNote ? (

          <>

            <input
              className="title-input"
              type="text"
              value={selectedNote.title}
              onChange={event =>
                updateNote("title", event.target.value)
              }
              placeholder="Note title"
            />

            <div className="editor-content">

              {/* Markdown Editor */}

              <section className="write-section">

                <h3>Write your note</h3>

                <textarea
                  value={selectedNote.body}
                  onChange={event =>
                    updateNote("body", event.target.value)
                  }
                  placeholder="Write your notes using Markdown..."
                />

              </section>

              {/* Markdown Preview */}

              <section className="preview-section">

                <h3>Live Preview</h3>

                <ReactMarkdown>
                  {selectedNote.body}
                </ReactMarkdown>

              </section>

            </div>

          </>

        ) : (

          <div className="empty-state">

            <h2>Welcome to My Notes 📝</h2>

            <p>Select a note or create a new note.</p>

            <button onClick={createNote}>
              Create Your First Note
            </button>

          </div>

        )}

      </main>

    </div>

  );
}

export default App;
