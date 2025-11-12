import React, { useCallback, useState } from 'react'
import Box from './Box'
import MyButton from './MyButton'

const UseCallBackPractice = () => {
    const [color,setColor] = useState("white")
    const [height,setHeight] = useState("30px")
    const [width,setWidth] = useState("30")
    const changeColor = useCallback(()=>{
            let color = "#"+ Math.floor(Math.random()*16777215).toString(16)
            console.log("color = "+ color)
            setColor(color)
        },[color])
    
        const changeSize = useCallback(() =>{
            let height = Math.floor(Math.random()*20)+100;
            let width = Math.floor(Math.random()*20)+150;
            console.log("size =" + height+" "+width)
            setHeight(height)
            setWidth(width)
        },[height,width])
  return (
    <div>
      <Box color={color} height={height} width={width} >I am in the box</Box>
      <MyButton myClick={changeColor}>Change Color</MyButton>
      <MyButton myClick={changeSize}>Change Size</MyButton>
    </div>
  )
}

export default UseCallBackPractice
