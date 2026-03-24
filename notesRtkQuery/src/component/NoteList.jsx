import { useDeleteNoteMutation, useGetNotesQuery } from "../feature/notes/notesApi"
import { useState } from "react";
import EditNode from "./EditNote";

const NotesList = () => {
    const { data: notes, isLoading } = useGetNotesQuery();
    const [deleteNote] = useDeleteNoteMutation();
    const [selectedNote, setSelectedNote] = useState(null);

    if (isLoading) {
        return <div>Loading....</div>
    }
    console.log(notes)

    return (
        <div>
            {
                notes && notes.map((note) => (
                    <div key={note.id}>
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                        <button onClick={()=>{deleteNote(note.id)}}>Delete</button>
                         <button onClick={() => setSelectedNote(note)}>
                        Edit
                    </button>
                    </div>
                ))
            }
            {selectedNote && (
                <EditNode note={selectedNote} 
                onClose={() => setSelectedNote(null)} // pass function
                />
            )}
        </div>
    )

}

export default NotesList