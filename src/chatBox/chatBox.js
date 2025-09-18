import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import {io} from "socket.io-client";
import { axiosInstance } from "../axiosInstance";

function ChatBox (){
    const [messages, setMessages] = useState([]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const selectedConv = useSelector((state) => state.SelectConversation.selectedConv);
  const [reciver, setReciver] = useState({});
  const myId=useSelector((state) => state.userData.userData?._id );
  const myAvater=useSelector((state) => state.userData.userData?.avatar);
      //const name=useSelector((state) => state.userData.userData.username);
  const [socket, setSocket] = useState(null);

  useEffect(()=>{
    setSocket(io("http://127.0.0.1:4000"))
    socket?.emit("user-online",myId);
  },[])
  useEffect(()=>{
    socket?.emit("user-online",myId);
  },[socket])

  useEffect(()=>{
    socket?.on("receive-message", (message) => {
      console.log(message);
      
      setMessages((prevMessages) => [...prevMessages, {
        message,
        tempKey: `${Date.now()}-${Math.random()}`, // unique fallback key
      }]);
      
    });
  },[socket])
  // auto-scroll to bottom when new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    //get messages from selected conversation
    selectedConv && axiosInstance.get(`message/getMessages/${selectedConv}`).then((res)=>{
      console.log(res.data);
      setMessages(res.data.data.messages);
    })

    selectedConv && axiosInstance.get(`conversation/getConversationById/${selectedConv}`).then((res)=>{
      console.log(res.data);
      setReciver(res.data.data.conversation.members[0]._id !== myId ? res.data.data.conversation.members[0] : res.data.data.conversation.members[1]);
    })
    
  }, [selectedConv]);


  const handleSend = () => {
    if (input.trim() === "") return;
    axiosInstance.post(`message/sendMessage`,{content:input,conversationid:selectedConv}).then((res)=>{
      console.log(res.data);
      setMessages([...messages, res.data.data.newMessage]);
    })
    socket?.emit("send-message", { text: input, recipientId: reciver._id });


    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

    return (
       <div className="d-flex flex-column vh-100">
            {/* Contact profile */}
          <div className="d-flex align-items-center p-3 border-bottom">
            <img
src={reciver.avatar?`http://127.0.0.1:4000${reciver.avatar}`:"https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"}
              alt=""
              className="rounded-circle me-2"
              width="50"
              height="50"
            />
            <div className="flex-grow-1">
              <p className="mb-0 fw-bold">{reciver.username}</p>
            </div>
          
          </div>

          {/* Messages */}
          
          <div className="flex-grow-1 overflow-auto p-3">
            <ul className="list-unstyled">
              {
              messages.map((msg) => (
                <li
                  key={msg._id ?? msg.tempKey}
                  className={`d-flex mb-3 ${
                    msg.senderid === myId ? "justify-content-end" : ""
                  }`}
                >
                  {msg.senderid !== myId && (
                    <img
src={reciver.avatar?`http://127.0.0.1:4000${reciver.avatar}`:"https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"}
                      alt=""
                      className="rounded-circle me-2"
                      width="40"
                      height="40"
                    />
                  )}
                  <div
                    className={`p-2 rounded ${
                      msg.senderid === myId
                        ? "bg-primary text-white"
                        : "bg-light"
                    }`}
                  >
                    {msg.content??msg.message}
                  </div>
                  {msg.senderid === myId && (
                    <img
                    src={myAvater?`http://127.0.0.1:4000${myAvater}`:"https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"
}                      alt=""
                      className="rounded-circle ms-2"
                      width="40"
                      height="40"
                    />
                  )}
                </li>
              ))}
              <div ref={messagesEndRef} />
            </ul>
          </div>

          {/* Input */}
          <div className="p-3 border-top">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Write your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="btn btn-primary" onClick={handleSend}>
                <i className="bi bi-send"></i>
              </button>
            </div>
          </div>
          </div>
    )
}
export default ChatBox