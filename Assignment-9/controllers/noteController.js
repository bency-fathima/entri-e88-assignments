let notes = [
  {
    id: "1",
    title: "Welcome",
    content: "This is your first note.",
    category: "General",
  },
  {
    id: "2",
    title: "Shopping list",
    content: "Milk, bread, and coffee.",
    category: "Personal",
  },
  {
    id: "3",
    title: "Project ideas",
    content: "Build a simple notes API with Express.",
    category: "Work",
  },
];

const getAllNotes = (req, res) => res.status(200).json(notes);

const getNoteById = (req, res) => {
  const note = notes.find((item) => item.id === req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });
  return res.status(200).json(note);
};

const createNote = (req, res) => {
  const { title, content, category } = req.body;
  if (!title || !content || !category) {
    return res
      .status(400)
      .json({ message: "title, content, and category are required" });
  }

  // Date.now() is used as requested; increment on the rare chance of a collision.
  let id = String(Date.now());
  while (notes.some((note) => note.id === id)) id = String(Number(id) + 1);

  const newNote = { id, title, content, category };
  notes.push(newNote);
  return res.status(201).json(newNote);
};

const updateNote = (req, res) => {
  const note = notes.find((item) => item.id === req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });

  const { title, content, category } = req.body;
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  if (category !== undefined) note.category = category;
  return res.status(200).json(note);
};

const deleteNote = (req, res) => {
  const index = notes.findIndex((item) => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Note not found" });

  const [deletedNote] = notes.splice(index, 1);
  return res
    .status(200)
    .json({ message: "Note deleted successfully", note: deletedNote });
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
