import React from 'react';

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2>MyPortfolio</h2>
      <div>
        <a href="#about">About</a> | 
        <a href="#projects">Projects</a> | 
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
    backgroundColor: '#222',
    color: 'white',
  }
};

export default Navbar;
