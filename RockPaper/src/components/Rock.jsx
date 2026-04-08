import React,{useState} from 'react'

const Rock = () => {
  const [userMove,setuserMove] = useState("")
  const [compMove,setcompMove] = useState("")
  const [result,setresult] = useState("")
  const [compScore,setcompScore] = useState(0)
  const [userScore,setuserScore] = useState(0)

  const choices = ["Rock","Paper","Scissors"];
  const RandomMoves = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)]
    setcompMove(computer)
    setuserMove(choice)


    if (choice === computer){
      setresult("Tie")
    }else if ((choice === "rock" && computer === "scissors") ||
      (choice === "paper" && computer === "rock") ||
      (choice === "scissors" && computer === "paper")){
        setresult("Win")
        setuserScore(userScore + 1)
    }else {
      setresult("Lost")
      setcompScore(compScore + 1)
    }

        }
  return (
    <div>
      <h1>You    :  Computer</h1>
      <h1>Your Score: {userScore}   Computer Score: {compScore}</h1>
      <h2> YourMove: {userMove}   -----------  ComputerMove: {compMove}</h2>
      <h1>{result}</h1>
      <button onClick={() => RandomMoves("Rock")}>Rock</button>
      <button onClick={() => RandomMoves("Paper")}>Paper</button>
      <button onClick={() => RandomMoves("Scissors")}>Scissors</button>
    </div>

  )
}

export default Rock



// import React, { useState } from 'react'

// const App = () => {
//   const [myChoice, setMyChoice] = useState("")
//   const [compChoice, setCompChoice] = useState("")
//   const [result, setResult] = useState("")

//   const choices = ["rock", "paper", "scissors"]

//   const playGame = (choice) => {
//     const computer = choices[Math.floor(Math.random() * choices.length)]

//     setMyChoice(choice)
//     setCompChoice(computer)

//     if (choice === computer) {
//       setResult("Draw")
//     } else if (
//       (choice === "rock" && computer === "scissors") ||
//       (choice === "paper" && computer === "rock") ||
//       (choice === "scissors" && computer === "paper")
//     ) {
//       setResult("Win")
//     } else {
//       setResult("Lose")
//     }
//   }

//   return (
//     <div>
//       <button onClick={() => playGame("rock")}>Rock</button>
//       <button onClick={() => playGame("paper")}>Paper</button>
//       <button onClick={() => playGame("scissors")}>Scissors</button>

//       <h4>Your Choice: {myChoice}</h4>
//       <h4>Computer Choice: {compChoice}</h4>

//       <h4>{result}</h4>
//     </div>
//   )
// }

// export default App