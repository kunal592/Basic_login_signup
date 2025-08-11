import { useState } from "react";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAdd = () => {
    if (text.trim() === "") return;
    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = text;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, text]);
    }
    setText("");
  };

  const handleEdit = (index) => {
    setText(notes[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <div className="flex space-x-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter note"
          className="flex-1 p-2 border rounded"
        />
        <button onClick={handleAdd} className="bg-blue-500 text-white px-4 py-2 rounded">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {notes.map((note, i) => (
          <li key={i} className="flex justify-between items-center border p-2 rounded">
            <span>{note}</span>
            <div className="space-x-2">
              <button onClick={() => handleEdit(i)} className="bg-yellow-500 px-2 py-1 rounded text-white">Edit</button>
              <button onClick={() => handleDelete(i)} className="bg-red-500 px-2 py-1 rounded text-white">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
