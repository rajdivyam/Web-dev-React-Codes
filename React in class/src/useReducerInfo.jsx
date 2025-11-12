import React, { useReducer } from 'react'

const UseReducerInfo = () => {
    const initialState = {
        color: "#000000",
        size: "30px"
    };
    const reducer = (state, action) => {
        switch (action) {
            case "red":
                return { color: "#ff0000", size: "20px" };
            case "green":
                return { color: "#00ff00", size: "20px" };
            case "blue":
                return { color: "#0000ff", size: "20px" };
            case "40px":
                return { ...state, size: "40px" };
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div style={{ height: "80vh" }}>
            <h2 style={{ color: state.color, fontSize: state.size }} >Use Reducer</h2>
            <button className='btn btn-primary m-2' onClick={() => { dispatch("red") }}>RED</button>
            <button className='btn btn-primary m-2' onClick={() => { dispatch("green") }}>GREEN</button>
            <button className='btn btn-primary m-2' onClick={() => { dispatch("blue") }}>BLUE</button>
            <button className='btn btn-primary m-2' onClick={() => { dispatch("40px") }}>SIZE</button>

        </div>
    )
}

export default UseReducerInfo;