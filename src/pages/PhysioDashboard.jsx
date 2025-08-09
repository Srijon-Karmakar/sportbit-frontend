// src/pages/PhysioDashboard.jsx

import React from 'react';
import PhysioSidebar from '../components/PhysioSidebar';
import NmdHeader from '../components/NmdHeader';
import './PhysioDashboard.css';

const PhysioDashboard = () => {
  return (
    <div className="physio-dashboard">
      <PhysioSidebar />
      <div className="dashboard-main">
        <NmdHeader title='Physio Dashboardr' />
        <div className="dashboard-content">
          <h2 className="dashboard-title">Physio Overview</h2>

          <div className="cards-grid">
            <div className="neumorphic-card">
              <h3>Active Injuries</h3>
              <p>12 Players</p>
            </div>

            <div className="neumorphic-card">
              <h3>Rehab Sessions Today</h3>
              <p>5 Sessions</p>
            </div>

            <div className="neumorphic-card">
              <h3>New Reports</h3>
              <p>3 Reports</p>
            </div>

            <div className="neumorphic-card">
              <h3>Alerts</h3>
              <p>2 Critical</p>
            </div>
          </div>

          {/* <div className="section">
            <h3 className="section-title">Recent Injury Reports</h3>
            <div className="table-container neumorphic-card">
              <table>
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Injury</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>John Smith</td>
                    <td>Hamstring</td>
                    <td>2025-07-25</td>
                    <td>In Treatment</td>
                  </tr>
                  <tr>
                    <td>Mike Jordan</td>
                    <td>Knee Sprain</td>
                    <td>2025-07-23</td>
                    <td>Rehab Phase</td>
                  </tr>
                  <tr>
                    <td>David Rami</td>
                    <td>Shoulder Dislocation</td>
                    <td>2025-07-20</td>
                    <td>Critical</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div> */}

        </div>
      </div>
    </div>
  );
};

export default PhysioDashboard;
