import React from 'react';
import { Heart, Shield, Clock, Target } from 'lucide-react';
import './Differentials.css';

const Differentials = () => {
    const differentials = [
        { title: "Atendimento Humanizado", icon: <Heart size={32} />, text: "Cada cliente é único e tratado com a devida importância e respeito." },
        { title: "Transparência e Ética", icon: <Shield size={32} />, text: "Atuação pautada na verdade e na clareza sobre riscos e possibilidades." },
        { title: "Respostas Rápidas", icon: <Clock size={32} />, text: "Agilidade na comunicação e no andamento processual." },
        { title: "Estratégia Personalizada", icon: <Target size={32} />, text: "Soluções desenhadas especificamente para o seu caso." },
    ];

    return (
        <section id="differentials" className="differentials">
            <div className="container">
                <h2 className="section-title text-center text-white">Nossos Diferenciais</h2>

                <div className="diff-grid">
                    {differentials.map((item, index) => (
                        <div key={index} className="diff-item">
                            <div className="diff-icon-circle">
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Differentials;
