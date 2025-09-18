import { combineReducers } from "redux"
import selectConvReducer from "./reducers/selectConvReducer"
import getUserDataReducer from "./reducers/getUserDataReducer"


export default  combineReducers({
    SelectConversation:selectConvReducer,
    userData:getUserDataReducer
})