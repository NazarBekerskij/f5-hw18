import { useContext } from "react";
import { NotesContext } from "./context/NotesContext";
import NoteItem from "./NoteItem";


function NoteList () {
const {notes} = useContext(NotesContext)

return (
<div>
    <h2>Нотатки: {notes.length}</h2>

    <ul>
        {notes.map((note) => (
            <NoteItem key={note.id} note={note}/>
        ))}
    </ul>
</div>
)
}


export default NoteList