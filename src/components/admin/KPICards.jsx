import React from 'react';
import { formatters } from '../../utils/formatters';

export const KPICards = ({ data }) => {
    const cards = [
        {
            title: 'Ingresos del Mes',
            value: formatters.money(data?.income || 0),
            icon: 'fa-dollar-sign',
            bg: 'bg-[#FAC100]/10',
            trend: '+8% vs mes anterior',
            trendColor: 'text-emerald-600'
        },
        {
            title: 'Alumnos Activos',
            value: data?.activeStudents || 0,
            icon: 'fa-users',
            bg: 'bg-emerald-100',
            subtitle: '12 primaria · 12 secundaria'
        },
        {
            title: 'Pagos por Validar',
            value: data?.pendingValidations || 0,
            icon: 'fa-clock',
            bg: 'bg-rose-100',
            subtitle: 'Requieren atención inmediata'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {cards.map((card, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 card-hover">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-gray-500">{card.title}</h3>
                        <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                            <i className={`fas ${card.icon} ${
                                index === 0 ? 'text-[#FAC100]' : 
                                index === 1 ? 'text-emerald-600' : 'text-rose-600'
                            }`}></i>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-[#111827]">{card.value}</p>
                    {card.trend && (
                        <p className={`text-xs ${card.trendColor} mt-2`}>{card.trend}</p>
                    )}
                    {card.subtitle && (
                        <p className="text-xs text-gray-500 mt-2">{card.subtitle}</p>
                    )}
                </div>
            ))}
        </div>
    );
};