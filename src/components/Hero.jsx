import React from 'react';
import { ChevronRight } from 'lucide-react';
import { IMAGES } from '../utils/images';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-bg" style={{ backgroundImage: `url(${IMAGES.bgHero})` }}></div>

            <div className="container hero-content">
                <div className="hero-logo-wrapper">
                    <img src={IMAGES.logoGold} alt="VMS Logo" className="hero-logo" />
                </div>

                <h1 className="hero-title">
                    <span className="text-gradient-gold">Excelência Jurídica</span> <br />
                    Transparência e Atuação Estratégica
                </h1>

                <p className="hero-subtitle">
                    Comprometidos com a defesa dos seus direitos através de soluções eficazes e atendimento humanizado.
                </p>

                <div className="hero-buttons">
                    <a href="https://wa.me/5594981019253" className="btn btn-gold">
                        Falar com Advogado
                        <ChevronRight size={16} style={{ marginLeft: '5px' }} />
                    </a>
                    <a href="#contact" className="btn btn-outline-gold">
                        Solicitar Consulta
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
