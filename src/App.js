import { useState } from "react";

export default function App() {
  return (
    <Counter />
  )
}

function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  const date = new Date();
  date.setDate(date.getDate() + count); // check google for documentation.

  return (
    <>
      <div>
        <button onClick={() => setCount((dec) => dec - 1)} style={{ margin: "1rem" }}>-</button>
        <span>Count: {Math.abs(count)}</span>
        <button onClick={() => setCount((inc) => inc + 1)} style={{ margin: "1rem" }}>+</button>

        <button onClick={() => setStep((dec) => dec - 1)} style={{ margin: "1rem" }}>-</button>
        <span>Step: {Math.abs(step)}</span>
        <button onClick={() => setStep((inc) => inc + 1)} style={{ margin: "1rem" }}>+</button>
      </div>

      <span>{count === 0 ? <DateR /> : count > 0 ? `${count} days from today, ` : `${Math.abs(count)} days ago was`}</span>
      <span>{date.toDateString()}</span>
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
