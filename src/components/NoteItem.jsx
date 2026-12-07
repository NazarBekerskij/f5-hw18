import { useContext } from "react"
import { NotesContext } from "./context/NotesContext"

function NoteItem({note}) {
    const {notes, setNotes} = useContext(NotesContext)

    const handleDelete = (noteId) => {
        setNotes(prev => prev.filter(note => note.id !== noteId))
    }

    return (
        <li>
            <p>{note.text}</p>
            <button onClick={() => handleDelete(note.id)} type="button">
                Видалити
            </button>
        </li>
    )
}

export default NoteItem

