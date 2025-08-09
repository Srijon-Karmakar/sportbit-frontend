import React, { useState } from 'react';
import './BookDemo.css';
import NmdHeader from '../components/NmdHeader'; 
import { motion } from 'framer-motion';

const BookDemo = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   alert("Demo booked successfully!");
  //   console.log("Submitted Data:", formData);
  //   setFormData({ name: '', email: '', organization: '', message: '' });
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/book-demo', formData);
      alert(res.data.message);
      setFormData({ name: '', email: '', organization: '', message: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Submission failed.');
    }
  };
  

  return (
    <div className="demo-page">
      <NmdHeader title="Book a Demo"/>
      <motion.div 
        className="demo-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="form-section neumorphic">
          <h2 className="gradient-text">Book a Free Demo</h2>
          <form onSubmit={handleSubmit} className="demo-form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="organization"
              placeholder="Club / Organization"
              value={formData.organization}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Tell us your needs..."
              value={formData.message}
              onChange={handleChange}
              rows={4}
            />
            <button type="submit" className="neumorphic-btn">Book Demo</button>
          </form>
        </div>

        <div className="contact-section neumorphic">
          <h3>Contact Us</h3>
          <p><strong>Email:</strong> support@sportbit.ai</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> 2nd Floor, SportBit HQ, Kolkata, India</p>
        </div>
      </motion.div>
    </div>
  );
};

export default BookDemo;
