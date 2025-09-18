import { applyMiddleware, createStore } from "redux";
import compinReducer from "./compinReducer";
import { composeWithDevTools } from "redux-devtools-extension";
import { thunk } from "redux-thunk";


const store= createStore(compinReducer,applyMiddleware(thunk));
export default store