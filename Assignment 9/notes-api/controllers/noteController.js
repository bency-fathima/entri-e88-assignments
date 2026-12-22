let notes = [
  { id: 1, title: 'Shopping List', content: 'Milk, eggs, bread', category: 'Personal' },
  { id: 2, title: 'Meeting Notes', content: 'Discuss sprint goals', category: 'Work' },
  { id: 3, title: 'Study Plan', content: 'Learn Express routing', category: 'Study' },
];

const findIndex = (id) => notes.findIndex((note) => note.id === Number(id));
const notFound = (res) => res.status(404).json({ message: 'Note not found' });

const getNotes = (req, res) => res.status(200).json(notes);

const getNoteById = (req, res) => {
  const index = findIndex(req.params.id);
  if (index === -1) return notFound(res);
  res.status(200).json(notes[index]);
};

const createNote = (req, res) => {
  const { title, content, category } = req.body || {};
  if (!title || !content || !category) {
    return res.status(400).json({ message: 'title, content and category are required' });
  }
  const note = { id: Date.now(), title, content, category };
  notes.push(note);
  res.status(201).json(note);
};

const updateNote = (req, res) => {
  const index = findIndex(req.params.id);
  if (index === -1) return notFound(res);
  const { title, content, category } = req.body || {};
  const note = notes[index];
  notes[index] = {
    id: note.id,
    title: title ?? note.title,
    content: content ?? note.content,
    category: category ?? note.category,
  };
  res.status(200).json(notes[index]);
};

const deleteNote = (req, res) => {
  const index = findIndex(req.params.id);
  if (index === -1) return notFound(res);
  const [deleted] = notes.splice(index, 1);
  res.status(200).json({ message: 'Note deleted', note: deleted });
};

module.exports = { getNotes, getNoteById, createNote, updateNote, deleteNote };
