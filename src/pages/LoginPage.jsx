import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
    const [isRightPanelActive, setIsRightPanelActive] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const user = await login(email, password);
            if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/padre');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simular registro
        setTimeout(() => {
            setLoading(false);
            setIsRightPanelActive(false);
        }, 800);
    };

    return (
        <section className="min-h-screen flex flex-col bg-[#111827] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-[#111827] to-black">
            <div className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-4xl">
                    <div className="text-center mb-8">
                        <div className="font-['Montserrat']">
                            <span className="font-bold text-sm tracking-wider text-gray-300">ACADEMIA DE BALONCESTO</span>
                            <span className="font-black text-2xl text-[#FAC100] block">NUGGET'S</span>
                        </div>
                    </div>

                    <div className={`auth-container ${isRightPanelActive ? 'right-panel-active' : ''}`}>
                        {/* Sign In Form */}
                        <div className="form-container sign-in-container">
                            <form className="form-auth" onSubmit={handleLogin}>
                                <h1 className="text-2xl font-bold text-[#111827] mb-4">Iniciar Sesión</h1>
                                {error && (
                                    <div className="bg-rose-100 text-rose-700 p-3 rounded-lg mb-4 text-sm w-full">
                                        {error}
                                    </div>
                                )}
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="Correo Electrónico" 
                                    defaultValue="admin@nuggets.com"
                                    disabled={loading}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent disabled:opacity-50"
                                />
                                <input 
                                    type="password" 
                                    name="password"
                                    placeholder="Contraseña" 
                                    defaultValue="123456"
                                    disabled={loading}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent disabled:opacity-50"
                                />
                                <a href="#" className="text-sm text-[#FAC100] hover:underline mt-2 mb-4">¿Olvidaste tu contraseña?</a>
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="btn-auth w-full flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {loading ? <i className="fas fa-spinner fa-spin"></i> : null}
                                    Ingresar
                                </button>
                            </form>
                        </div>

                        {/* Sign Up Form */}
                        <div className="form-container sign-up-container">
                            <form className="form-auth" onSubmit={handleRegister}>
                                <h1 className="text-2xl font-bold text-[#111827] mb-4">Crear Cuenta</h1>
                                <input 
                                    type="text" 
                                    name="name"
                                    placeholder="Nombre completo" 
                                    disabled={loading}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent disabled:opacity-50"
                                />
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="Correo Electrónico" 
                                    disabled={loading}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent disabled:opacity-50"
                                />
                                <input 
                                    type="password" 
                                    name="password"
                                    placeholder="Contraseña" 
                                    disabled={loading}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent disabled:opacity-50"
                                />
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="btn-auth mt-4 w-full flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {loading ? <i className="fas fa-spinner fa-spin"></i> : null}
                                    Crear Cuenta
                                </button>
                            </form>
                        </div>

                        {/* Overlay */}
                        <div className="overlay-container">
                            <div className="overlay">
                                <div className="overlay-panel overlay-left">
                                    <h1 className="text-3xl font-bold text-[#111827] mb-4">¡Hola de nuevo!</h1>
                                    <p className="text-base mb-8 text-[#111827] font-medium">Si ya tienes una cuenta registrada da click aquí</p>
                                    <button 
                                        type="button"
                                        className="btn-auth ghost" 
                                        onClick={() => setIsRightPanelActive(false)}
                                    >
                                        INICIAR SESIÓN
                                    </button>
                                </div>
                                <div className="overlay-panel overlay-right">
                                    <h1 className="text-3xl font-bold text-[#111827] mb-4">¡Bienvenido!</h1>
                                    <p className="text-base mb-8 text-[#111827] font-medium">Regístrate para comenzar a gestionar tus pagos</p>
                                    <button 
                                        type="button"
                                        className="btn-auth ghost" 
                                        onClick={() => setIsRightPanelActive(true)}
                                    >
                                        REGISTRARSE
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};