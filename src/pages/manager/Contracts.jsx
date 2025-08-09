import React, { useState } from 'react';
import ManagerSidebar from '../../components/ManagerSidebar';
import NmdHeader from '../../components/NmdHeader';
import './Contracts.css';
import { motion } from 'framer-motion';

const sampleApplications = [
  {
    id: 1,
    name: 'John Doe',
    position: 'Forward',
    status: 'Pending',
    message: 'Looking to join the club. Experienced in national-level matches.',
  },
  {
    id: 2,
    name: 'Alex Smith',
    position: 'Goalkeeper',
    status: 'Pending',
    message: 'Strong background in club tournaments. Ready to relocate.',
  },
];

export default function OffersAndContracts() {
  const [applications, setApplications] = useState(sampleApplications);

  const handleAccept = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: 'Accepted' } : app
      )
    );
  };

  const handleReject = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: 'Rejected' } : app
      )
    );
  };

  return (
    <div className="offers-page">
      <ManagerSidebar />
      <div className="main-content">
        <NmdHeader />

        <div className="content-wrapper">
          <motion.h1
            className="gradient-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Player Applications & Contract Management
          </motion.h1>

          <section className="applications-section">
            <h2>Pending Applications</h2>
            <div className="applications-list">
              {applications.map((app) => (
                <motion.div
                  key={app.id}
                  className="application-card neumorphic"
                  whileHover={{ scale: 1.02 }}
                >
                  <h3>{app.name}</h3>
                  <p><strong>Position:</strong> {app.position}</p>
                  <p><strong>Message:</strong> {app.message}</p>
                  <p className={`status ${app.status.toLowerCase()}`}>
                    {app.status}
                  </p>
                  {app.status === 'Pending' && (
                    <div className="actions">
                      <button className="accept-btn neumorphic" onClick={() => handleAccept(app.id)}>Accept</button>
                      <button className="reject-btn neumorphic" onClick={() => handleReject(app.id)}>Reject</button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>

          <section className="offer-form-section neumorphic">
            <h2>Send Offer to Player</h2>
            <form className="offer-form">
              <input type="text" placeholder="Player Name" required />
              <input type="text" placeholder="Position" required />
              <input type="number" placeholder="Salary Offer (₹)" required />
              <textarea placeholder="Additional Contract Terms" rows={4}></textarea>
              <motion.button whileHover={{ scale: 1.05 }} className="send-offer-btn">Send Offer</motion.button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
