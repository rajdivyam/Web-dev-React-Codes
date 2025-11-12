import React from 'react'

const MyButton = ({children, myClick}) => {
    console.log("Inside button")
  return (
    <div>
      <button onClick={myClick} className='btn btn-danger m-1'>{children}</button>
    </div>
  )
}

export default React.memo(MyButton)
