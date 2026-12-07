import { useState, useContext, useRef } from "react";
import { NotesContext } from "./context/NotesContext";
import { nanoid } from "nanoid";

function NoteForm() {
    const [text, setText] = useState("")
    const { notes, setNotes } = useContext(NotesContext);
    const inputRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        if(text.trim() === ""){
            return
        }

        const newNote = {
            id: nanoid(),
            text,
        }
        setNotes([...notes, newNote])
        setText("")

        inputRef.current.focus();
    }


  return (
    <form
     className="note-form"
    onSubmit={handleSubmit}
    >
      <input 
      ref={inputRef}
      type="text" 
      placeholder="Напишіть нотаку" 
      onChange={(event) => setText(event.target.value)}
      value={text}
      />

      <button type="submit">Додати</button>
    </form>
  );
}

export default NoteForm;
