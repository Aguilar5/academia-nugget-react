import React from 'react';

export const BottomNav = ({ activeScreen, onScreenChange }) => {
    const buttons = [
        { id: 'inicio', icon: 'fa-home', label: 'Inicio' },
        { id: 'pagar', icon: 'fa-credit-card', label: 'Pagar' },
        { id: 'historial', icon: 'fa-history', label: 'Historial' },
        { id: 'registro', icon: 'fa-user-plus', label: 'Registrar' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 md:hidden">
            <div className="flex justify-around items-center h-16">
                {buttons.map(btn => (
                    <button
                        key={btn.id}
                        onClick={() => onScreenChange(btn.id)}
                        className={`bottom-nav-btn flex flex-col items-center justify-center w-14 text-gray-500 ${
                            activeScreen === btn.id ? 'active text-[#FAC100]' : ''
                        }`}
                    >
                        <i className={`fas ${btn.icon} text-xl`}></i>
                        <span className="text-xs mt-1">{btn.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};