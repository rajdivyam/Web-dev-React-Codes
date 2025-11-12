import React, { useEffect, useRef, useState } from 'react'

const UseRefInfo = () => {
    const [info,setInfo] = useState("")
    const [count,setCount] = useState(0)
    const infoRef = useRef()
    const countRef = useRef()
    useEffect(()=>{
        infoRef.current.focus()
        countRef.current = setInterval(()=>{
            setCount(prev => prev+1)
        },1000)

        return ()=>{
            clearInterval(countRef.current)
        }
    },[])
    const doClear = ()=>{
        infoRef.current.value = ""
        infoRef.current.focus()
        infoRef.current.style.color = "#00ff00"

    }
  return (
    <div style={{height:"80vh"}} className='d-flex flex-column'>
      <h2>Example of UseRef</h2>
        <div>
            <input type="text" ref={infoRef} style={{width:"200px", height:"40px"}} value={info} onChange={(e) => setInfo(e.target.value)} />
            <button onClick={doClear} className='btn btn-danger m-2'>Clear</button>
            <h3>Counter: {count}</h3>
            <button className='btn btn-primary m-2' onClick={()=>{
                clearInterval(countRef.current)
               
            }}>Stop Counter</button>
        </div>
    </div>
  )
}

export default UseRefInfo
