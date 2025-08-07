import "./box.css";


function Box({go, setGo, id, box, boxes, setBoxes, winsMessagge}){ 
    const handleClick = (e) =>{
        const notTaken = !boxes[id];
        if(winsMessagge){
            return;
        }

        if(notTaken){
            if(go === "circle"){
                handleBoxChange("circle");
                setGo("cross")
            }
            else if(go === "cross"){
                handleBoxChange("cross")
                setGo("circle")
            }
        }   
    }

    const handleBoxChange = (boxToChange) =>{
        let copyBoxes = [...boxes];
        copyBoxes[id] = boxToChange;
        setBoxes(copyBoxes);
    }


    return (
         <div className="box" onClick={handleClick}>
            <div className={box}>{box ? (box === "circle" ? "O" : "X") : ""}</div>
        </div>  
    )
   
}
export default Box;