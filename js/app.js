// OriNote Application JavaScript Code

// Function to initialize the application
function initializeApp() {
    renderNotes();
}

// Function to save notes to localStorage
function saveToLocalStorage(notes) {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Function to get notes from localStorage
function getFromLocalStorage() {
    const notes = localStorage.getItem('notes');
    return notes ? JSON.parse(notes) : [];
}

// Function to render notes on the screen
function renderNotes() {
    const notesContainer = document.getElementById('notesContainer');
    notesContainer.innerHTML = '';
    const notes = getFromLocalStorage();
    notes.forEach((note, index) => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note';
        noteElement.innerHTML = `<h3>Note ${index + 1}</h3><p>${note.content}</p>`;
        notesContainer.appendChild(noteElement);
    });
}

// Function to add a new note
function addNote() {
    const noteInput = document.getElementById('noteInput');
    const notes = getFromLocalStorage();
    notes.push({ content: noteInput.value });
    saveToLocalStorage(notes);
    noteInput.value = '';
    renderNotes();
}

// Function to search notes
function searchNotes() {
    const searchInput = document.getElementById('searchInput');
    const notesContainer = document.getElementById('notesContainer');
    const notes = getFromLocalStorage();
    const searchTerm = searchInput.value.toLowerCase();
    notesContainer.innerHTML = '';
    const filteredNotes = notes.filter(note => note.content.toLowerCase().includes(searchTerm));
    filteredNotes.forEach((note, index) => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note';
        noteElement.innerHTML = `<h3>Note ${index + 1}</h3><p>${note.content}</p>`;
        notesContainer.appendChild(noteElement);
    });
}

// Admin panel functionality
function adminPanel() {
    const notes = getFromLocalStorage();
    const adminContainer = document.getElementById('adminContainer');
    adminContainer.innerHTML = '';
    notes.forEach((note, index) => {
        const adminNote = document.createElement('div');
        adminNote.innerHTML = `<p>${note.content}</p><button onclick="deleteNote(${index})">Delete</button>`;
        adminContainer.appendChild(adminNote);
    });
}

function deleteNote(index) {
    const notes = getFromLocalStorage();
    notes.splice(index, 1);
    saveToLocalStorage(notes);
    renderNotes();
    adminPanel();
}

// Event listeners for buttons
document.getElementById('addNoteButton').addEventListener('click', addNote);
document.getElementById('searchButton').addEventListener('click', searchNotes);

// Initialize app on load
window.onload = initializeApp;