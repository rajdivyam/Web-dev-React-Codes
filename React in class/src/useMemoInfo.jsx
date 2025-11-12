import React, { useState } from 'react'
import Table from './component/Table'


const useMemoInfo = () => {
    const [num,setNum] = useState(2);
    const [color, setColor] = useState("black");
    const changeColor = (c)=>{
        let randomColor = Math.floor(Math.random()*16777215).toString(16);
        setColor("#"+randomColor);
    }
  return (
    <div className='d-flex flex-column' style={{height:"80vh"}}>
      <h1>I am use Memo Page</h1>
      <input type="text" value={num} onChange={(e)=>{setNum(e.target.value)}} />
      <button className='btn btn-primary' onClick={changeColor}>Change Color</button>
      <div style={{color:color}}>
      <Table num = {num}/>

      </div>
    </div>
  )
}

export default useMemoInfo
