import axios from "axios";

function getUserData(token) {
    return function(dispatch){
        axios.get("http://127.0.0.1:4000/user/getUserData", {headers:{Authorization:`Bearer ${token}`}})
    .then((res) => dispatch({
        type:"GET_USER_DATA",
         payload:res.data.data.user
        }))
    .catch((err) => console.log(err));}
}
export default getUserData