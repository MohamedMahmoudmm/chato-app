import { useState, useRef, useEffect } from "react";
import Conversation from "../conversation/conversation";
import { useDispatch, useSelector } from "react-redux";
import AllUsers from "../allUsers/allUser";
import axios from "axios";
import ChatBox from "../chatBox/chatBox";
import getUserData from "../redux/actions/getUserData";

function Chats(props) {
     const selectedConv=useSelector((state)=>state.SelectConversation.selectedConv);
     const dispatch=useDispatch();
useEffect(()=>{  
     const token=localStorage.getItem("token");
  dispatch(getUserData(token));
  
},[])


  
  return (
    <div className="container-fluid vh-100 d-flex flex-column">
      <div className="row flex-grow-1">
        {/* Sidebar */}
        <Conversation />

        {/* Chat Content */}
        <div className="col-12 col-sm-8 col-md-8 col-lg-7 d-flex flex-column p-0">
          {
            selectedConv?<ChatBox/>:<div className="d-flex flex-column vh-100 justify-content-center">Select Conversation</div>
          }
          
          
        </div>
        {/* <AllUsers/> */}
      </div>
    </div>
  );
}

export default Chats;
