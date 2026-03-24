import { useState } from "react"
import { useUpdateNoteMutation } from "../feature/notes/notesApi";
import { useEffect } from "react";

const EditNode = ({note, onClose})=>{
    const [title, setTitle]=useState(note.title);
    const [content, setContent]=useState(note.content)

    const [updateNote,{isLoading, isError, error}]= useUpdateNoteMutation();

    useEffect(()=>{
        if(note){
            setTitle(note.title);
            setContent(note.content)
        }
    },[note])

    const handleSubmit = async(e)=>{
        e.preventDefault();
        await updateNote({id: note.id, title, content})
        setContent("")
        setTitle("")
         onClose();   // 👈 THIS is your setSelectedNote(null)
    }

    return(
        <form onSubmit={handleSubmit}>
             <input
            type= "text"
            value={title}
            onChange={(e)=> setTitle(e.target.value)}
            placeholder="Title"
            disabled={isLoading}
            />
            <br/><br/>
            <textarea
            value={content}
            onChange={(e)=>setContent(e.target.value)}
            placeholder="Content"
            disabled={isLoading}
            />
            <br/><br/>
            <button type="submit" disabled={isLoading}>Update Note</button>
            {
                isError && <div>Error: {error.data.msg || "Update Failed"}</div>
            }
        </form>
    )

}

export default EditNode
