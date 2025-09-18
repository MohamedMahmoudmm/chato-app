import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectConv } from "../redux/actions/selectConv";
import { axiosInstance } from "../axiosInstance";


function AllUsers() {
      const [contact,setContact] = useState([]);
      const dispatch=useDispatch();
const token=localStorage.getItem("token");
     
      useEffect(()=>{
        axiosInstance.get("user/getUsers").then((res)=>{
          console.log(res.data);
          
          setContact(res.data.data.users);
        })

      },[])
   

      function startConversation(id){
          axiosInstance.post("conversation/startConversation",{
    receiverid:[
      id
    ]
}).then((res)=>{
  console.log(res.data);
  dispatch(selectConv(res.data.data.conversation._id));
})
      }
    return (
        <div className="col-12 col-md-3 col-lg-2 border-end d-flex flex-column p-0">
          {/* Search */}
          <div className="p-3 border-bottom">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search contacts..."
              />
            </div>
          </div>

          {/* Contacts */}
          <div className="flex-grow-1 overflow-auto">
            <ul className="list-group list-group-flush">
              {
                contact?.map((c)=>{
                  return (
                    <li className="list-group-item d-flex align-items-center" key={c._id} onClick={()=>startConversation(c._id)}>
                    <img
                    src={c.avatar?`http://127.0.0.1:4000${c.avatar}`:"https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png" }
                  alt=""
                  className="rounded-circle me-2"
                  width="45"
                  height="45"
                />
                <div>
                  <p className="mb-0 fw-bold">{c.username}</p>
                  <small className="text-muted">click to start chatting with</small>
                </div>
              </li>
                  )
                })
              }
            </ul>
          </div>
        </div>
    )
}

export default AllUsers