// src/pages/ClubOffers.jsx
import React, { useState } from 'react';
import NmdSidebar2 from '../components/NmdSidebar2';
import './NmdClubOffers.css';
import NmdHeader from '../components/NmdHeader';

const dummyOffers = [
  {
    id: 1,
    clubName: "Kolkata Kings",
    logo: "https://via.placeholder.com/60x60?text=KK",
    position: "Forward",
    salary: "₹75,000/month",
    status: "Pending",
    location: "Kolkata",
    description: "Join as a leading forward for upcoming league season.",
  },
  {
    id: 2,
    clubName: "Mumbai Tigers",
    logo: "https://via.placeholder.com/60x60?text=MT",
    position: "Midfielder",
    salary: "₹60,000/month",
    status: "Accepted",
    location: "Mumbai",
    description: "Be part of our dynamic midfield crew.",
  },
  {
    id: 3,
    clubName: "Delhi Dragons",
    logo: "https://via.placeholder.com/60x60?text=DD",
    position: "Goalkeeper",
    salary: "₹82,000/month",
    status: "Declined",
    location: "Delhi",
    description: "Elite goalkeeper position available now.",
  },
  // Add more offers to fill the page...
];

const ClubOffers = () => {
  return (
    <div className="club-offers-wrapper">
      <NmdSidebar2 />
      <div className="club-offers-main">
        <NmdHeader title="Club Offers" />
        {/* <div className="header-bar neumorphic">
          <h2 className="gradient-text">🏆 Club Offers</h2>
          <div className="actions">
            <button className="neumorphic-btn">🏠 Home</button>
            <button className="neumorphic-btn">⏻ Logout</button>
          </div>
        </div> */}

        <div className="offers-container">
          {dummyOffers.map((offer) => (
            <div key={offer.id} className="offer-card neumorphic">
              <div className="club-info">
                <img src={offer.logo} alt="Club Logo" className="club-logo" />
                <div>
                  <h3>{offer.clubName}</h3>
                  <p>{offer.location}</p>
                </div>
              </div>
              <p><strong>Position:</strong> {offer.position}</p>
              <p><strong>Salary:</strong> {offer.salary}</p>
              <p className="description">{offer.description}</p>
              <p><strong>Status:</strong> <span className={`status ${offer.status.toLowerCase()}`}>{offer.status}</span></p>
              <div className="actions">
                {offer.status === "Pending" && (
                  <>
                    <button className="action-btn neumorphic accept">Accept</button>
                    <button className="action-btn neumorphic decline">Decline</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClubOffers;
