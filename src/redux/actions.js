export const increment = () => {
    return {
        type: "INCREMENT"
    }
}

export const decrement = () => {
    return {
        type: "DECREMENT"
    }
}

export const addNumber = (num) => ({
    type: "ADD_NUMBER",
    payload: num
})