import React from 'react';
import { useNavigate } from 'react-router-dom';
import homevedio from '../assets/0813.mp4'

const Home = () => {
  const navigate = useNavigate();

  // Color palette for SDG 11: Sustainable Cities and Communities
  const sdgColors = {
    primary: '#FD9D24', // Orange
    secondary: '#FFCD00', // Yellow
    accent: '#B53A35',   // Red-brown
    text: '#333333',     // Dark text
    lightText: '#ffffff', // Light text
    background: '#f4f4f4' // Light gray background
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  const containerStyle = {
    fontFamily: '"Helvetica Neue", Arial, sans-serif',
    lineHeight: '1.6',
    backgroundColor: sdgColors.background,
    color: sdgColors.text,
    minHeight: '100vh'
  };

  const heroSectionStyle = {
    position: 'relative',
    height: '85vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: sdgColors.lightText,
    textAlign: 'center',
    overflow: 'hidden'
  };

  const videoStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px'
  };

  const sectionStyle = {
    padding: '80px 5%',
    textAlign: 'center'
  };

  const buttonSectionStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '30px',
    marginTop: '50px'
  };

  const buttonContainerStyle = {
    flex: '1',
    minWidth: '250px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const buttonStyle = {
    backgroundColor: sdgColors.primary,
    color: sdgColors.lightText,
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    marginTop: '20px',
    transition: 'background-color 0.3s ease',
    ':hover': {
      backgroundColor: sdgColors.accent
    }
  };

  const sdgContentStyle = {
    textAlign: 'left',
    maxWidth: '800px',
    margin: '0 auto'
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section with Video Background and Text */}
      <section style={heroSectionStyle}>
        <video autoPlay loop muted style={videoStyle}>
          <source src={homevedio} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div style={overlayStyle}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Sustainable Cities</h1>
          <p style={{ fontSize: '1.5rem', maxWidth: '600px' }}>
            Making cities and human settlements inclusive, safe, resilient and sustainable.
          </p>
        </div>
      </section>

      {/* Content Section for SDG 11 */}
      <section style={{...sectionStyle, backgroundColor: '#fff'}}>
        <h2 style={{ color: sdgColors.primary, fontSize: '2.5rem', marginBottom: '20px' }}>
          About SDG 11
        </h2>
        <div style={sdgContentStyle}>
          <p>
            SDG 11 aims to revitalize and improve urban areas to be better places to live for all. The goal focuses on a range of critical issues including housing, transportation, and waste management. It seeks to ensure that cities are not only functional but also safe, inclusive, and environmentally friendly.
          </p>
          <p>
            Key targets of SDG 11 include providing access to safe and affordable housing, improving public transport, enhancing urban planning, protecting cultural and natural heritage, and reducing the environmental impact of cities.
          </p>
        </div>
      </section>

      {/* CTA Sections for Events, Waste Management, and Forum */}
      <section style={sectionStyle}>
        <h2 style={{ color: sdgColors.accent, fontSize: '2.5rem', marginBottom: '50px' }}>
          Join Us in Our Mission
        </h2>
        <div style={buttonSectionStyle}>
          {/* Upcoming Events CTA */}
          <div style={{...buttonContainerStyle, borderColor: sdgColors.primary}}>
            <h3 style={{ color: sdgColors.primary, fontSize: '1.5rem' }}>Upcoming Events</h3>
            <p>
              Join us at our next event to learn more and connect with the community.
            </p>
            <button
              onClick={() => handleNavigate("/events")}
              style={buttonStyle}
            >
              Explore Events
            </button>
          </div>

          {/* Waste Management CTA */}
          <div style={{...buttonContainerStyle, borderColor: sdgColors.secondary}}>
            <h3 style={{ color: sdgColors.secondary, fontSize: '1.5rem' }}>Waste Management</h3>
            <p>
              Learn about effective waste management practices and how you can contribute.
            </p>
            <button
              onClick={() => handleNavigate('/waste')}
              style={{...buttonStyle, backgroundColor: sdgColors.secondary, color: sdgColors.text}}
            >
              Learn More
            </button>
          </div>

          {/* Forum CTA */}
          <div style={{...buttonContainerStyle, borderColor: sdgColors.accent}}>
            <h3 style={{ color: sdgColors.accent, fontSize: '1.5rem' }}>Community Forum</h3>
            <p>
              Share your ideas, ask questions, and collaborate with others in our forum.
            </p>
            <button
              onClick={() => handleNavigate('/forum')}
              style={{...buttonStyle, backgroundColor: sdgColors.accent}}
            >
              Go to Forum
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;