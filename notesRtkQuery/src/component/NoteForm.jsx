import { useState } from "react";
import { useAddNoteMutation } from "../feature/notes/notesApi";

const NoteForm = ()=>{
    const[title, setTitle] = useState("");
    const[content, setContent]= useState("");
    const[addNote] = useAddNoteMutation();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        await addNote({title, content})
        setTitle("");
        setContent("");
    }
    return(
        <form onSubmit={handleSubmit}>
            <input
            type= "text"
            value={title}
            onChange={(e)=> setTitle(e.target.value)}
            placeholder="Enter Title"
            />
            <br/><br/>
            <textarea
            value={content}
            onChange={(e)=>setContent(e.target.value)}
            placeholder="Enter Content"

            />
            <br/><br/>
            <button type="submit">Add Note</button>
        </form>
    )
}

export default NoteForm