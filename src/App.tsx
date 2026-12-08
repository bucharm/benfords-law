import { useState } from 'react'
import './App.css'
import Papa from "papaparse";
import BenfordChart from "./assets/chart.tsx"
import sample from './assets/sample.tsx';


function firstDigit(cell: string) {
  //zbaveni mezer a whitespace a dani tecky misto carky abz to number dal jako cislo a nedal NaN
  const cleaned = cell.replace(/\s/g, "").replace(",", ".");

  //pokud tam nic neni
  if (cleaned === "") {
    return null;
  }

  //musi to byt number nebo prijde string cislo+text
  const num = Number(cleaned)

  //zbavime se textu a 0 ktera zakonu neodpovida
  if (isNaN(num) || num === 0) {
    return null;
  }

  // potrebujeme aby to bylo v tavru ze to zacina cislem i kdyz je tam desetina carka a ne jen cele cislo
  let n = Math.abs(num);
  // nasobim 10 do te doby nez je to cislo vetsi nez jedna
  while (n < 1) {
    n = n * 10;
  }
  //[0] funguje jen na string proto to dvakrat prevadim
  return Number(String(n)[0]);
}


function App() {
  const [text, setText] = useState("");

  const parsed = Papa.parse<string[]>(text, { skipEmptyLines: true }).data

  //console.log(parsed);
  // objekt kde klic je cislice a hodnota kolikrat se objevila
  const benfordCounts: Record<number, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0
  };

  let countParsed = 0;

  if (Array.isArray(parsed[0]) && parsed[0].length > 0) {
    parsed.forEach((row) => {
      row.forEach((cell) => {
        const digit = firstDigit(cell);
        if (digit) {
          benfordCounts[digit]++;
          countParsed++;
        }
      });
    });
  }

  const benfordNumbers = Object.values(benfordCounts);

  //console.log(countParsed);



  return (
    <>
      <h1>Vizualizace Benfordova zákona</h1>
      <form
        onSubmit={(e) => {
          //porad dokola to neloadi
          e.preventDefault()
          const data = new FormData(e.currentTarget);
          setText(data.get("text") as string) // potreba string na papaparse
        }}
      >
        <textarea name="text">{sample}</textarea>
        <button type="submit">Analyzovat</button>
      </form>
      <BenfordChart counts={benfordNumbers}  total={countParsed} />
    </>
  )
}

export default App