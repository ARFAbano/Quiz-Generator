import React from 'react';
import {  FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <>
            <div style={{ backgroundColor: '#e0e6f0', padding: '20px', textAlign: 'center' }}>
                <div style={{ marginBottom: '10px' }}>
                   
                    <a href="https://github.com/ARFAbano" target='_blank' rel="noopener noreferrer" style={{ margin: '0 10px', color: '#333', fontSize: '24px' }}>
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/arfa-bano-613047237/" target='_blank' rel="noopener noreferrer" style={{ margin: '0 10px', color: '#0077B5', fontSize: '24px' }}>
                        <FaLinkedin />
                    </a>
                </div>
                <div>
                    <p style={{ margin: 0, fontSize: '14px' }}>
                        &copy; 2025 . All rights reserved.
                    </p>
                </div>
            </div>
        </>
    );
};

export default Footer;