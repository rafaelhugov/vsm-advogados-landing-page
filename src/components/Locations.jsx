import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { IMAGES } from '../utils/images';
import './Locations.css';

const Locations = () => {
    // Shared number for now, but configured for different messages/units if needed
    const phoneNumber = "5594981019253";

    return (
        <section className="locations">
            <div className="locations-overlay"></div>
            <div className="container locations-container">
                <div className="locations-header">
                    <h4 className="section-label text-gold">ONDE ESTAMOS</h4>
                    <h2 className="locations-title">Atuação em Diversas Regiões do Brasil</h2>
                    <p className="locations-subtitle">
                        Atendemos presencialmente e online, oferecendo suporte jurídico especializado em diferentes estados.
                    </p>
                </div>

                <div className="map-visual">
                    {/* SVG Map of Brazil using a simplified path */}
                    <div className="map-svg-container">
                        <img src={IMAGES.brazilMap} alt="Mapa do Brasil" className="brazil-map-image" />

                        <div className="map-pin pin-pa" title="Escritório no Pará">
                            <div className="pin-pulse"></div>
                            <MapPin size={24} fill="#C69C6D" color="#0A1F4F" />
                            <span className="pin-label">PA</span>
                        </div>
                        <div className="map-pin pin-ma" title="Escritório no Maranhão">
                            <div className="pin-pulse"></div>
                            <MapPin size={24} fill="#C69C6D" color="#0A1F4F" />
                            <span className="pin-label">MA</span>
                        </div>
                        <div className="map-pin pin-to" title="Escritório no Tocantins">
                            <div className="pin-pulse"></div>
                            <MapPin size={24} fill="#C69C6D" color="#0A1F4F" />
                            <span className="pin-label">TO</span>
                        </div>
                    </div>
                </div>

                <div className="locations-actions">
                    <a href={`https://wa.me/${phoneNumber}?text=Olá, gostaria de falar com o advogado da Unidade PA`} className="btn btn-gold location-btn">
                        <div className="btn-icon-box"><Phone size={20} /></div>
                        Escritório no Pará
                    </a>
                    <a href={`https://wa.me/${phoneNumber}?text=Olá, gostaria de falar com o advogado da Unidade MA`} className="btn btn-gold location-btn">
                        <div className="btn-icon-box"><Phone size={20} /></div>
                        Escritório no Maranhão
                    </a>
                    <a href={`https://wa.me/${phoneNumber}?text=Olá, gostaria de falar com o advogado da Unidade TO`} className="btn btn-gold location-btn">
                        <div className="btn-icon-box"><Phone size={20} /></div>
                        Escritório no Tocantins
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Locations;
