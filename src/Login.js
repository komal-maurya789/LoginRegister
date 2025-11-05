import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import Validation from './LoginValidation';

function Login() {
    const [values, setValues] = useState({ email: '', password: '' });

    const [errors, setErrors] = useState({});

    const handleInput = (e) => {
        setValues(prev => ({ ...prev, [e.target.name]: e.target.value })); 
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        setErrors(Validation(values));
    }
    return (
        <div className="d-flex justify-content-center align-items-center bg-dark vh-100">
            <div className="bg-white p-4 rounded w-25">
                <h2 className="mb-4 text-center">Sign In</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            <strong>Email</strong>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter Email"
                            autoComplete="off"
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
                            name="password"
                            placeholder="Enter Password"
                            autoComplete="off"
                            className="form-control rounded-0" onChange={handleInput}
                        />
                        {errors.password && <span className='text-danger'>{errors.password}</span>}
                    </div>

                    <button type="submit" className="btn btn-danger w-100 rounded-0 mb-2">
                        <strong>Login</strong>
                    </button>

                    <p className="text-center mb-2">You agree to our terms and policies</p>

                    <Link to="/signup">
                        <button type="button" className="btn btn-light border w-100 rounded-0">
                            <strong>Create Account</strong>
                        </button>
                    </Link>
                </form>
            </div>
        </div>
    );
}

export default Login;
