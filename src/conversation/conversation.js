import axios from "axios";
import { use, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectConv } from "../redux/actions/selectConv";
import { axiosInstance } from "../axiosInstance";
import Settings from "../setteings/setting";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom/cjs/react-router-dom.min";


function Conversation() {
  const [contact, setContact] = useState([]);
  const dispatch = useDispatch();
  const selectedConv = useSelector((state) => state.SelectConversation.selectedConv);

  const myId = useSelector((state) => state.userData.userData?._id);
  const name = useSelector((state) => state.userData.userData?.username);
  const avatar = useSelector((state) => state.userData.userData?.avatar);
  const [newAvatar, setAvatar] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    axiosInstance.get("conversation/getConversation").then((res) => {
      console.log(res.data);

      setContact(res.data.data.conversations);
    })

  }, [selectedConv]);
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("myid");
    localStorage.removeItem("myname");
  //             history.push("/login");

}
  function changeImg(e) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("avatar", file); // field name must match upload.single("avatar")

    axiosInstance.post("user/updateUser", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      }
    })
      .then((res) => {
        console.log(res.data);
        // refresh avatar in UI
        setAvatar(null)
        setAvatar(res.data.data.user.avatar);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function SelectConversation(id) {
    dispatch(selectConv(id))

  }


  return (
  <div className="col-12 col-sm-4 col-md-4 col-lg-3 border-end d-flex flex-column p-0">
    {/* Profile */}
    <div className="d-flex align-items-center p-3 border-bottom">
      <>
        <img
          src={newAvatar==null?
            avatar
              ? `http://127.0.0.1:4000${avatar}`
              : "https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png":`http://127.0.0.1:4000${newAvatar}`
          }
          alt="avatar"
          className="rounded-circle me-2 border border-2"
          width="50"
          height="50"
          style={{ cursor: "pointer" }}
          onClick={() => fileInputRef.current.click()}
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={changeImg}
        />
        </>
        <div className="flex-grow-1 d-flex justify-content-between align-items-center">
  <p className="mb-0 fw-bold">{name}</p>
<Dropdown>
      <Dropdown.Toggle  id="dropdown-basic">
        <i className="bi bi-gear-fill"></i>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Settings />
      </Dropdown.Menu>
    </Dropdown>

  </div>
      
    </div>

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
        {contact?.map((c) => (
          <li
            className="list-group-item d-flex align-items-center"
            key={c._id}
            onClick={() => SelectConversation(c._id)}
          >
            <img
              src={
                c.members[0]._id === myId
                  ? c.members[1].avatar
                    ? `http://127.0.0.1:4000${c.members[1].avatar}`
                    : "https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"
                  : c.members[0].avatar
                  ? `http://127.0.0.1:4000${c.members[0].avatar}`
                  : "https://www.freeiconspng.com/thumbs/profile-icon-png/profile-icon-9.png"
              }
              alt=""
              className="rounded-circle me-2"
              width="45"
              height="45"
            />
            <div>
              <p className="mb-0 fw-bold">
                {c.members[0]._id === myId
                  ? c.members[1].username
                  : c.members[0].username}
              </p>
              <small className="text-muted">Last chat preview here...</small>
            </div>
          </li>
        ))}
      </ul>
    </div>

    {/* Bottom bar */}
    <div className="d-flex border-top ">
     
      <Link to="/login" className="btn btn-primary flex-fill" onClick={() => logout()}>
<i class="bi bi-box-arrow-right"></i>        LogOut
      </Link>
      
    </div>
  </div>
);

}

export default Conversation