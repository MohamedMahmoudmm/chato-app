import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { axiosInstance } from "../axiosInstance"; // adjust path
import getUserData from "../redux/actions/getUserData";

function Settings() {
  const token = localStorage.getItem("token");

  // get current user data from Redux
  const myUser = useSelector((state) => state.userData.userData);
  const myname = myUser?.username || "";
  const myPrivate = myUser?.private || false;

  const [name, setName] = useState(myname);
  const [isPrivate, setIsPrivate] = useState(myPrivate);
const dispatch = useDispatch();
 
  function handleToggle(e) {
    setIsPrivate(e.target.checked);
  }

  function change() {
    axiosInstance
      .post("user/updateUser",{ username: name, _private: isPrivate })
      .then((res) => {
        console.log("Updated:", res.data);
        dispatch(getUserData(token));
        // optionally dispatch Redux action to refresh userData
      })
      .catch((err) => {
        console.error("Update error:", err);
      });
  }

  return (
    <div className="container p-3" style={{ maxWidth: "300px" }}>

      {/* Username input */}
      <div className="mb-3">
        <label className="form-label">Username</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-control"
        />
      </div>

      {/* Private toggle */}
      <div className="form-check form-switch mb-3">
        <input
          className="form-check-input"
          type="checkbox"
          role="switch"
          id="privateSwitch"
          checked={isPrivate}
          onChange={handleToggle}
        />
        <label className="form-check-label" htmlFor="privateSwitch">
          Private account
        </label>
      </div>

      {/* Save button */}
      <button className="btn btn-primary w-100" onClick={change}>
        Save Changes
      </button>
    </div>
  );
}

export default Settings;
