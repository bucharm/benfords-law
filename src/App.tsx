import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("")

  console.log(text);
  

  return (
    <>
      <h1>Vizualizace Benfordova zákona</h1>
      <form
        onSubmit={(e) => {
          //porad dokola to neloadi
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          setText(data.get("text") as string)
        }}
      >
        <textarea name="text" />
        <button type="submit">Analyzovat</button>
      </form>
    </>
  )
}

export default App