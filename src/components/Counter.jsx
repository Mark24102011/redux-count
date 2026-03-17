import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, addNumber } from "../redux/actions"

export default function Counter() {
    const count = useSelector(state => state.count)
    const newCount = useSelector(state => state.newCount)
    const dispatch = useDispatch()

    // 👇 ВОТ ЗДЕСЬ
    const [inputValue, setInputValue] = useState("")

    return (
        <>
            <h1>{count}</h1>

            <div>
                <button onClick={() => dispatch(increment())}>+</button>
                <button onClick={() => dispatch(decrement())}>-</button>
            </div>
            <div className="div">
                <h2>your number: {newCount}</h2>

                <label>Enter your number</label>

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />

                <button onClick={() => dispatch(addNumber(inputValue))}>
                    add
                </button>
            </div>
        </>
    )
}