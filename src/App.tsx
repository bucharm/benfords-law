import { useState } from 'react'
import './App.css'
import Papa from "papaparse";

function App() {
  const [text, setText] = useState("");

  const parsed = Papa.parse<string[]>(text, { skipEmptyLines: true }).data


  let countParsed = 0

  if (Array.isArray(parsed[0]) && parsed[0].length > 0) {

    //countParsed = parsed[0].length

    for (let i = 0; i < parsed[0].length; i++) {
      const element = parsed[0][i];
      
    }
  }

  
  console.log(countParsed);
  
  

  return (
    <>
      <h1>Vizualizace Benfordova zákona</h1>
      <form
        onSubmit={(e) => {
          //porad dokola to neloadi
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          setText(data.get("text") as string) // potreba string na papaparse
        }}
      >
        <textarea name="text" />
        <button type="submit">Analyzovat</button>
      </form>
    </>
  )
}

export default App