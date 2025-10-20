import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./index.css";

const cores = ["#ead3a7", "#9de0f5", "#ef89ba", "#fae890", "#abe9c1"];

function randomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function Note(props) {
  const [rotation, setRotation] = useState(0);
  const [cor, setCor] = useState("");

  useEffect(() => {
    setRotation(randomInt(-5, 5));
    setCor(cores[randomInt(0, cores.length - 1)]); 
  }, []);

  const style = { 
    transform: `rotate(${rotation}deg)`,
    backgroundColor: cor   
  };

  return (
    <div className="card" style={style}>
      <h3 className="card-title">{props.title}</h3>
      <div className="card-content">{props.children}</div>
      
      {/* Ícone de editar e botão apagar abaixo do texto */}
      <div className="card-actions">
        <Link to={`edit/${props.id}`}>✏️</Link>
        <button
          className="delete_button"
          onClick={() => props.onDelete()}
        >
          Apagar
        </button>
      </div>
    </div>

  );
}
