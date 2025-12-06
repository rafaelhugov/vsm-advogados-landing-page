import React from 'react';
import { Scale, Users, Gavel, FileText, Briefcase, ShieldCheck } from 'lucide-react';
import './PracticeAreas.css';

const PracticeAreas = () => {
    const areas = [
        { title: "Direito Civil", icon: <Scale size={40} />, desc: "Contratos, responsabilidade civil, família e sucessões." },
        { title: "Direito Trabalhista", icon: <Briefcase size={40} />, desc: "Defesa de direitos trabalhistas e assessoria empresarial." },
        // { title: "Direito Penal", icon: <Gavel size={40} />, desc: "Atuação em inquéritos policiais e processos criminais." },
        // { title: "Direito Administrativo", icon: <FileText size={40} />, desc: "Licitações, contratos públicos e defesa de servidores." },
        { title: "Consultoria Jurídica", icon: <ShieldCheck size={40} />, desc: "Prevenção de litígios e análise de riscos." },
        { title: "Direito do Consumidor", icon: <Users size={40} />, desc: "Relações de consumo e defesa contra abusos." }
    ];

    return (
        <section id="practices" className="practices">
            <div className="container">
                <div className="section-header text-center">
                    <h4 className="section-label text-gradient-gold">O QUE FAZEMOS</h4>
                    <h2 className="section-title">Áreas de Atuação</h2>
                    <div className="separator-gold"></div>
                </div>

                <div className="areas-grid">
                    {areas.map((area, index) => (
                        <div key={index} className="area-card">
                            <div className="icon-wrapper">
                                {React.cloneElement(area.icon, { strokeWidth: 1.5 })}
                            </div>
                            <h3>{area.title}</h3>
                            <p>{area.desc}</p>
                            <div className="card-border"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PracticeAreas;
