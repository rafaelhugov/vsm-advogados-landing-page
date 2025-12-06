import React from 'react';
import { Shield, BookOpen, Clock } from 'lucide-react';
import { IMAGES } from '../utils/images';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container about-container">

                <div className="about-text">
                    <h4 className="section-label text-gradient-gold">SOBRE NÓS</h4>
                    <h2 className="section-title">Comprometimento e Excelência na Advocacia</h2>
                    <p className="about-description">
                        O escritório <strong>VMS – Vasconcelos Advogados</strong> atua com foco na defesa intransigente dos direitos de seus clientes.
                        Nossa trajetória é marcada pela ética, estratégia jurídica personalizada e um profundo conhecimento das leis.
                    </p>
                    <p className="about-description">
                        Entendemos que cada caso é único. Por isso, oferecemos um atendimento humanizado,
                        buscando sempre as soluções mais eficazes e ágeis para suas demandas jurídicas.
                    </p>

                    <div className="about-features">
                        <div className="feature-item">
                            <Shield className="feature-icon" size={24} />
                            <div>
                                <h5>Ética e Transparência</h5>
                                <p>Relação de confiança absoluta com o cliente.</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <BookOpen className="feature-icon" size={24} />
                            <div>
                                <h5>Conhecimento Profundo</h5>
                                <p>Atualização constante nas diversas áreas do Direito.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="about-image-wrapper">
                    <div className="about-image-bg"></div>
                    <img src={IMAGES.bgHero} alt="Lady Justice" className="about-image" />
                    <div className="about-badge">
                        <div className="badge-icon-wrapper">
                            <Shield size={32} color="#C69C6D" />
                        </div>
                        <span className="badge-text" style={{ fontSize: '0.9rem', marginTop: '5px' }}>Excelência Jurídica</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
