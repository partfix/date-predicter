import { useState } from "react";

export default function App() {
  return (
    <Counter />
  )
}

function Counter() {
  const [step, setStep] = useState(1)
  const [count, setCount] = useState(0)


  const date = new Date();
  date.setDate(date.getDate() + count); // check google for documentation.

  function handleReset() {
    setCount(0)
    setStep(1)
  }

  return (
    <>
      <div>
        <input type="range" min='0' max='10' value={step} onChange={e => setStep(Number(e.target.value))} /><span>{step}</span><br />
      </div>
      <div >
        <button onClick={() => setCount(c => c - step)}> -</button>
        <input className="separate" type="text" value={count} onChange={e => setCount(Number(e.target.value) + step)} />
        <button onClick={() => setCount(c => c + step)}> +</button>
      </div >

      <span className="condi tion">{count === 0 ? <DateR /> : count > 0 ? `${count} days from today ` : `${Math.abs(count)} days ago was `}</span >
      <span>{date.toDateString()}</span>

      {
        (count !== 0 || step !== 1) ? < div >
          <button className="button" onClick={handleReset}>Reset</button>
        </div > : null
      }

    </>
  )
}

function DateR() {
  return (
    <>
      <p style={{ fontWeight: "bold" }}> The current date today is </p>
    </>
  )
}
