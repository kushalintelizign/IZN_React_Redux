
import './App.css'
import EditNode from './component/EditNote'
import NoteForm from './component/NoteForm'
import NotesList from './component/NoteList'

const exampleNote = {
  id: "10",
  title: "Sample note",
  content: "This is for sample note ."
}
function App() {
 

  return (
<>
<NotesList/> 
<hr style={{
  border: '0',
  height: '1px',
  backgroundColor: '#ccc',
  margin: '20px 0'
}} />
<NoteForm/>

{/* <EditNode note={exampleNote}/> */}
</>
  )
}

export default App
