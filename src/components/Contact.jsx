import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container contact-container">

                <div className="contact-info">
                    <h2 className="section-title text-white">Entre em Contato</h2>
                    <p className="contact-text">
                        Estamos prontos para atender você com agilidade e compromisso.
                    </p>

                    <div className="contact-methods">
                        <div className="method-item">
                            <Phone className="method-icon" />
                            <div>
                                <h4>Telefones / WhatsApp</h4>
                                <p>(94) 98101-9253</p>
                                <p>(94) 99100-7841</p>
                            </div>
                        </div>
                        {/* 
            <div className="method-item">
              <Mail className="method-icon" />
              <div>
                <h4>E-mail</h4>
                <p>contato@vmsadvogados.com.br</p>
              </div>
            </div>
            */}
                    </div>

                    <a href="https://wa.me/5594981019253" className="btn btn-gold btn-large">
                        Enviar Mensagem Agora
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Contact;
