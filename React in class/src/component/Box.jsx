import React from 'react'

const Box = ({color,height,width,children}) => {
    console.log("Inside box")
  return (
    <div>
      <div style={{height:height, width:width, backgroundColor:color, border:"2px solid black", borderRadius:"10px", padding:"20px", alignContent:"center", textAlign:"center", display:"flex", justifyContent:"center", alignItems:"center"}}>
            {children}
      </div>
    </div>
  )
}

export default Box
