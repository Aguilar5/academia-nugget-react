import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleNavigation = (screen) => {
        if (user?.role === 'parent') {
            // Disparar evento personalizado para cambiar pantalla en ParentDashboard
            window.dispatchEvent(new CustomEvent('parentNavigate', { detail: screen }));
        }
    };

    if (!user) return null;

    return (
        <nav className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo con link a About */}
                    <Link to="/about" className="flex items-center hover:opacity-80 transition cursor-pointer">
                        <img src="/logo.png" alt="Logo Nuggets" 
                            className="h-10 w-auto object-contain mr-2"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23111827\' rx=\'20\'/%3E%3Ctext x=\'50\' y=\'68\' font-size=\'32\' text-anchor=\'middle\' fill=\'%23FAC100\' font-family=\'Montserrat\' font-weight=\'bold\'%3EN%3C/text%3E%3C/svg%3E';
                            }}
                        />
                        <div className="font-['Montserrat']">
                            <span className="font-bold text-xs tracking-wider text-gray-600 block leading-tight">
                                ACADEMIA DE BALONCESTO
                            </span>
                            <span className="font-black text-xl text-[#FAC100] block leading-tight">
                                NUGGET'S
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation - Solo para padres */}
                    {user.role === 'parent' && (
                        <div className="hidden md:flex items-center space-x-1">
                            <button 
                                onClick={() => handleNavigation('inicio')}
                                className="desktop-nav-btn px-4 py-2 text-gray-600 hover:text-[#FAC100] hover:bg-gray-50 rounded-lg transition flex items-center gap-2 font-medium"
                            >
                                <i className="fas fa-home"></i> Inicio
                            </button>
                            <button 
                                onClick={() => handleNavigation('pagar')}
                                className="desktop-nav-btn px-4 py-2 text-gray-600 hover:text-[#FAC100] hover:bg-gray-50 rounded-lg transition flex items-center gap-2 font-medium"
                            >
                                <i className="fas fa-credit-card"></i> Pagar
                            </button>
                            <button 
                                onClick={() => handleNavigation('historial')}
                                className="desktop-nav-btn px-4 py-2 text-gray-600 hover:text-[#FAC100] hover:bg-gray-50 rounded-lg transition flex items-center gap-2 font-medium"
                            >
                                <i className="fas fa-history"></i> Historial
                            </button>
                            <button 
                                onClick={() => handleNavigation('registro')}
                                className="desktop-nav-btn px-4 py-2 text-gray-600 hover:text-[#FAC100] hover:bg-gray-50 rounded-lg transition flex items-center gap-2 font-medium"
                            >
                                <i className="fas fa-user-plus"></i> Registrar Jugador
                            </button>
                        </div>
                    )}

                    {/* User Menu */}
                    <div className="relative">
                        <button 
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="flex items-center gap-3 bg-gray-50 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100 transition"
                        >
                            <div className="w-9 h-9 bg-gradient-to-br from-[#111827] to-[#FAC100] rounded-full flex items-center justify-center text-white">
                                <i className="fas fa-user"></i>
                            </div>
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-semibold text-[#111827]">{user.name}</p>
                                <p className="text-xs text-gray-500">
                                    {user.role === 'admin' ? 'Administrador' : 'Padre de Familia'}
                                </p>
                            </div>
                            <i className={`fas fa-chevron-down text-gray-400 text-sm transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}></i>
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                                <div className="px-4 py-2 border-b border-gray-100">
                                    <p className="text-xs text-gray-500">Sesión activa</p>
                                </div>
                                <button 
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition flex items-center gap-2"
                                >
                                    <i className="fas fa-sign-out-alt"></i> Cerrar Sesión
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};