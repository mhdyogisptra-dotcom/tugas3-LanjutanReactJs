import React, { useState } from 'react';
import './RegistrationForm.css'; // Mengimpor file CSS

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        username: '',
        password: ''
    });
    
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validateForm = () => {
        let formErrors = {};
        if (!formData.fullName) formErrors.fullName = 'Nama lengkap harus diisi';
        if (!formData.email) {
            formErrors.email = 'Email harus diisi';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            formErrors.email = 'Format email tidak valid';
        }
        if (!formData.username) formErrors.username = 'Username harus diisi';
        if (!formData.password) formErrors.password = 'Password harus diisi';
        return formErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formErrors = validateForm();
        if (Object.keys(formErrors).length === 0) {
            console.log('Form data:', formData); // Data yang dicetak di konsol
            // Proses registrasi di sini
        } else {
            setErrors(formErrors);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <h2>Registrasi Pengguna</h2>
            <div>
                <label>Nama Lengkap:</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
                {errors.fullName && <p>{errors.fullName}</p>}
            </div>
            <div>
                <label>Email:</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
                {errors.email && <p>{errors.email}</p>}
            </div>
            <div>
                <label>Username:</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} />
                {errors.username && <p>{errors.username}</p>}
            </div>
            <div>
                <label>Password:</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} />
                {errors.password && <p>{errors.password}</p>}
            </div>
            <button type="submit">Daftar</button>
        </form>
    );
};

export default RegistrationForm;