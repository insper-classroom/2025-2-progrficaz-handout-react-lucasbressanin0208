import axios from "axios";
import { useLoaderData, useNavigate } from "react-router-dom";
import { useState } from "react";
import AppBar from "../AppBar";

export async function loader({ params }) {
  const note = await axios
    .get(`http://localhost:8000/api/notes/${params.noteId}/`)
    .then((response) => response.data);

  return { note };
}

export default function Editar() {
  const navigate = useNavigate(); 
  const { note } = useLoaderData();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const salvarNota = (e) => {
    e.preventDefault();
    const data = { title, content };

    axios
      .put(`http://localhost:8000/api/notes/${note.id}/`, data)
      .then(() => navigate("/"))
      .catch((err) => console.error("Erro ao atualizar nota:", err));
  };

  return (
    <>
      <AppBar />
      <main className="container">
        <form className="form-card" onSubmit={salvarNota}>
          <input
            className="form-card-title"
            type="text"
            name="titulo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="autoresize"
            name="detalhes"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
          <button className="btn" type="submit">Salvar</button>
        </form>
      </main>
    </>
  );
}
