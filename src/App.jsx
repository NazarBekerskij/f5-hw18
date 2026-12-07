import "./App.css";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Title from "./components/Title";
import { NotesProvider } from "./components/context/NotesContext";

function App() {
  return (
    <NotesProvider>
      <div className="notes-app">
        <Title />
        <NoteForm />
        <NoteList />
      </div>
    </NotesProvider>
  );
}

export default App;