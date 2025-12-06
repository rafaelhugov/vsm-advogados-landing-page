import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { IMAGES } from '../utils/images';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
            <div className="container header-container">
                <a href="#home" className="logo-wrapper">
                    <div className="logo">
                        <img src={IMAGES.logoHeader} alt="VMS Advogados" />
                    </div>
                    <div className="logo-text">
                        <span className="logo-title">VASCONCELOS</span>
                        <span className="logo-subtitle">ADVOGADOS</span>
                    </div>
                </a>

                <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                    <ul className="nav-list">
                        <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Sobre</a></li>
                        <li><a href="#practices" onClick={() => setIsMenuOpen(false)}>Áreas de Atuação</a></li>
                        <li><a href="#differentials" onClick={() => setIsMenuOpen(false)}>Diferenciais</a></li>
                        <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contato</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <a href="https://wa.me/5594981019253" target="_blank" className="btn btn-gold whatsapp-btn">
                        <Phone size={18} style={{ marginRight: '8px' }} />
                        <span>WhatsApp</span>
                    </a>
                    <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
