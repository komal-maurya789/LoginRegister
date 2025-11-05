import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from 'react-router-dom';
import Validation from './SignupValidation';
import axios from "axios";

function Signup() {
    const [values, setValues] = useState({ name:'', email: '', password: '' });

const navigate = useNavigate();

    const [errors, setErrors] = useState({});

    const handleInput = (e) => {
        setValues(prev => ({ ...prev, [e.target.name]: e.target.value })); 
    };


    const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = Validation(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
        axios.post('http://localhost:8081/signup', values)
            .then(res => {
                console.log("Signup success", res);
                navigate('/');
            })
            .catch(err => console.log("Signup error", err));
    }
}

    return (
        <div className="d-flex justify-content-center align-items-center bg-dark vh-100">
            <div className="bg-white p-4 rounded w-25">
                <h2 className="mb-4 text-center">Sign up</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                            <strong>Name</strong>
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Enter Name"
                            autoComplete="off"
                            name="name"
                            className="form-control rounded-0" onChange={handleInput}
                        />
                        {errors.name && <span className='text-danger'>{errors.name}</span>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            <strong>Email</strong>
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter Email"
                            autoComplete="off"
                            name="email"
                            className="form-control rounded-0" onChange={handleInput}
                        />
                        {errors.email && <span className='text-danger'>{errors.email}</span>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                            <strong>Password</strong>
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                            autoComplete="off"
                            name="password"
                            className="form-control rounded-0" onChange={handleInput}
                        />
                        {errors.password && <span className='text-danger'>{errors.password}</span>}
                    </div>

                    <button type="submit" className="btn btn-danger w-100 rounded-0 mb-2">
                        <strong>Register</strong>
                    </button>

                    <p className="text-center mb-2">Already have an account?</p>
                    <Link to="/">
                        <button type="button" className="btn btn-light border w-100 rounded-0">
                            <strong>Login</strong>
                        </button>
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default Signup;
