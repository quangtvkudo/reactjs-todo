import { useState } from "react"

export default function Square({ value, handleClick }) {
    return (
        <button 
            className="square" 
            style={{
                width: 40,
                height: 40
            }}
            onClick={handleClick}
            >
            {value}
        </button>
    )
}