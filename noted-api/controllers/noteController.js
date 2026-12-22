// In-memory array with 3 pre-loaded notes
let notes = [
    { id: 1, title: "Learn Node.js", content: "Study modules and npm", category: "Study" },
    { id: 2, title: "Grocery List", content: "Milk, eggs, bread", category: "Personal" },
    { id: 3, title: "Project Meeting", content: "Discuss API design", category: "Work" },
];

// GET /api/notes
const getAllNotes = (req, res) => {
    res.status(200).json(notes);
};

// GET /api/notes/:id
const getNoteById = (req, res) => {
    const note = notes.find((n) => n.id === Number(req.params.id));
    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
};

// POST /api/notes
const createNote = (req, res) => {
    const { title, content, category } = req.body || {};
    const newNote = { id: Date.now(), title, content, category };
    notes.push(newNote);
    res.status(201).json(newNote);
};

const updateNote = (req, res) => {
    const note = notes.find((n) => n.id === Number(req.params.id));
    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }
    const { title, content, category } = req.body || {};
    note.title = title ?? note.title;
    note.content = content ?? note.content;
    note.category = category ?? note.category;
    res.status(200).json(note);
};

const deleteNote = (req, res) => {
    const index = notes.findIndex((n) => n.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Note not found" });
    }
    notes.splice(index, 1);
    res.status(200).json({ message: "Note deleted successfully" });
};

module.exports = { getAllNotes, getNoteById, createNote, updateNote, deleteNote };