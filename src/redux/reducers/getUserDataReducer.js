
const INITIAL_STATE = {
    userData: null
}
export default function getUserDataReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case "GET_USER_DATA":
            return { userData: action.payload };
        default:
            return state;
    }
}