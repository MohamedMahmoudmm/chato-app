

import { use, useEffect, useState } from 'react';
import InputForm from './inputForm.js';
import axios from 'axios';

function Login(props) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            props.history.push("/chat");
        }
    })

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    function handleInputChange(e) {
        if (e.target.name === 'email') {
            setEmail(e.target.value);
        } else if (e.target.name === 'password') {
            setPassword(e.target.value);
        }
    }
    function validateForm(e) {
        e.preventDefault();
        axios.post("http://127.0.0.1:4000/user/login", {
            email: email,
            password: password
        }).then((res) => {
            console.log(res.data);
            localStorage.setItem("token", res.data.data.token);
            localStorage.setItem("myid", res.data.data.user._id);
            localStorage.setItem("myname", res.data.data.user.username);
            props.history.push("/chat");

        })
    //    setErrors({
    //        ...errors,
    //        email:
    //            email.length === 0
    //                ? "Email is required"
    //                : !emailRegex.test(email) && "Invalid email format",
    //        password:
    //            password.length === 0
    //                ? "Password is required"
    //                : password.length < 8 && "Password must be at least 8 characters",
    //    });
    //     console.log(errors);

    //     if (errors.email == "" && errors.password == "") {
    //         console.log("Form is valid");
    //        //props.history.push("/todo");
    //     }

    }

    function togglePass() {
        setShowPassword(!showPassword);
    }

    return (
       <div className="d-flex justify-content-center align-items-center vh-100">
  <div className="container w-50 p-4 border rounded shadow">
    <form onSubmit={e => e.preventDefault()}>
      <InputForm
        label="Email address"
        value={email}
        name="email"
        onChange={handleInputChange}
      />
      <p className="text-danger">{errors.email}</p>

      <InputForm
        label="Password"
        value={password}
        name="password"
        type={showPassword ? "text" : "password"}
        className={showPassword ? "show-password" : ""}
        onChange={(event) => handleInputChange(event)}
      />
      <p className="text-danger">{errors.password}</p>

      <button
        type="submit"
        className="btn btn-primary w-100 mt-3"
        onClick={(e) => validateForm(e)}
      >
        Login
      </button>
    </form>
  </div>
</div>

    );
}

export default Login;