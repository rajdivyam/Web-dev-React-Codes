import React, { useCallback, useState } from 'react'
import Title from './Title'
import MyButton from './MyButton'

const UseCallbackInfo = () => {
    console.log("Inside callback")
    const [color, setColor ] = useState("black")
    const [size, setSize] = useState("30px")
    const changeColor = useCallback(()=>{
        let color = "#"+ Math.floor(Math.random()*16777215).toString(16)
        console.log(color)
        setColor(color)
    },[color])

    const changeSize = useCallback(() =>{
        let size = Math.floor(Math.random()*60)+30;
        console.log(size+"px")
        setSize(size+"px")
    },[size])
  return (
    <div style={{height:"80vh"}}>
      <Title>UseCallback Page</Title>
        <Title>UseCallback Page 23 </Title>
        <h3 style={{color:color, fontSize:size}}>Welcome to callback hook</h3>
        <div style={{display:"flex",flexDirection:"column", justifyContent:"center", gap:"10px", marginTop:"10px"}}>
        <MyButton myClick={changeColor}>Change Color</MyButton>
        <MyButton myClick={changeSize}>Change Size</MyButton>
        </div>

    </div>
  )
}

export default UseCallbackInfo
