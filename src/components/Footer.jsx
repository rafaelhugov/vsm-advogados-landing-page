import React from 'react';
import { IMAGES } from '../utils/images';
import './Footer.css';
import { Globe } from 'lucide-react'; // Assuming Globe icon is from lucide-react

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        {/* Updated Logo */}
                        <img src={IMAGES.footerLogo} alt="VMS Vasconcelos Advogados" className="footer-logo-img" />
                        <p className="footer-tagline">
                            Excelência jurídica com atuação nacional.
                            <br />
                            Compromisso com o seu direito.
                        </p>
                    </div>
                    <div className="regional-info">
                        <div className="regional-header">
                            <Globe size={20} color="#C69C6D" />
                            <span className="regional-title"><strong>Atendimento:</strong> Pará | Maranhão | Tocantins | Brasil inteiro (online)</span>
                        </div>

                        <div className="regional-flags">
                            <span title="Brasil" style={{ fontSize: '1.5rem' }}>🇧🇷</span>
                            <div className="flag-item" title="Pará">
                                <img src={IMAGES.flagPA} alt="Bandeira Pará" />
                            </div>
                            <div className="flag-item" title="Maranhão">
                                <img src={IMAGES.flagMA} alt="Bandeira Maranhão" />
                            </div>
                            <div className="flag-item" title="Tocantins">
                                <img src={IMAGES.flagTO} alt="Bandeira Tocantins" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="separator-footer"></div>

                <div className="footer-copyright">
                    <p>&copy; {new Date().getFullYear()} VMS Vasconcelos Advogados. Todos os direitos reservados.</p>
                </div>

                {/* Optional: Social Links */}
                <div className="footer-social">
                    {/* Icons here if needed */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
