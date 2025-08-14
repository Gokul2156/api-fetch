import { useState } from "react"


function Count(){

    const[num,SetNum]=useState(0)

    const increCount=()=>{
        SetNum(num+1)
    }

    const reset=()=>{
        SetNum(0)
    }
return(
    <>
    <div className="container">
    <h4 className="container">Count:{num}</h4>
    <button onClick={increCount} className="btn btn-primary">Count</button>
    <button onClick={reset} className="btn btn-warning">Reset</button>
    </div>
    </>
)
}
export default Count