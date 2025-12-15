import { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
        await axios.post('http://localhost:3000/auth/register', formData);
        alert('Registrasi berhasil! Silakan login.');
        } catch (error) {
        alert('Registrasi gagal!');
        }
    };

    return (
        <div className="container mx-auto p-8 max-w-md">
        <h1 className="text-3xl font-bold mb-8">Register</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
                required
            />
            </div>
            <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
                required
            />
            </div>
            <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
                required
            />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">
            Register
            </button>
        </form>
        </div>
    );
};

export default Register;
