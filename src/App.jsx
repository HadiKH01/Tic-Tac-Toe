import './App.css'
import Box from "../src/components/box";
import { useEffect, useState } from 'react';

function App() {
  const [boxes, setBoxes] = useState(["","","","","","","","",""]);
  const [go, setGo]  = useState("circle");
  const[winsMessagge, setWinsMessage] = useState("");
  const winnerOptions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ]

  useEffect(() =>{
    winnerOptions.forEach((option) =>{
        const circleWins = option.every((box) => boxes[box] === "circle");
        const crossWins = option.every((box) => boxes[box] === "cross");
      if(circleWins){
        setWinsMessage("Circle Wins!!!")
      }
      else if(crossWins){
        setWinsMessage("Cross Wins!!!")
      }
    })
  }, [boxes]);

  useEffect(() =>{
    if(boxes.every((box) => box !== "") && !winsMessagge){
      setWinsMessage("Draw!!!");
    }
  }, [boxes, winsMessagge]);

  return(
    <div className="container">
      <div className="game-board">
        {boxes.map((box, index) =>{
          return(
            <Box key={index} id={index} go={go} setGo={setGo} box={box} boxes={boxes} setBoxes={setBoxes} winsMessagge={winsMessagge} /> 
          )
        })}
      </div>
      <div>{winsMessagge}</div>
      { !winsMessagge && <div className='turns'>{`it's now ${go} turns`}</div>}
    </div>
  )
}

export default App
