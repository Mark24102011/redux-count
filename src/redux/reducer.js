const initialState = {
    count: 0,
    newCount: 0
}

export default function reducer(state = initialState, action) {
    switch (action.type) {
        case "INCREMENT":
            return {
                ...state,
                count: state.count + 1
            }

        case "DECREMENT":
            return {
                ...state,
                count: state.count - 1
            }

        case "ADD_NUMBER":
            return {
                ...state,
                newCount: state.newCount + Number(action.payload)
            }

        default:
            return state
    }
}