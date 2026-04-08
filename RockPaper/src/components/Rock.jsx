import React, { useState } from 'react'

const Rock = () => {
  const [userMove, setuserMove] = useState("")
  const [compMove, setcompMove] = useState("")
  const [result, setresult] = useState("")
  const [compScore, setcompScore] = useState(0)
  const [userScore, setuserScore] = useState(0)

  const choices = ["Rock", "Paper", "Scissors"];

  const RandomMoves = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];

    setcompMove(computer);
    setuserMove(choice);

    if (choice === computer) {
      setresult("Tie");
    } 
    else if (
      (choice === "Rock" && computer === "Scissors") ||
      (choice === "Paper" && computer === "Rock") ||
      (choice === "Scissors" && computer === "Paper")
    ) {
      setresult("Win");
      setuserScore(prev => prev + 1); 
    } 
    else {
      setresult("Lost");
      setcompScore(prev => prev + 1);  
    }
  }

  return (
    <div>
      <h1>You : Computer</h1>
      <h1>Your Score: {userScore}   Computer Score: {compScore}</h1>
      <h2>YourMove: {userMove}  -------- ComputerMove: {compMove}</h2>
      <h1>{result}</h1>

      <button onClick={() => RandomMoves("Rock")}>Rock</button>
      <button onClick={() => RandomMoves("Paper")}>Paper</button>
      <button onClick={() => RandomMoves("Scissors")}>Scissors</button>
    </div>
  )
}

export default Rock