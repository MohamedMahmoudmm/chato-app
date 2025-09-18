
const INITIAL_STATE = {
    selectedConv: null
}
export default function selectConvReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case "SELECT_CONV":
            return { selectedConv: action.payload };
        default:
            return state;
    }
}