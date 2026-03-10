import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AboutPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleBackToHome = () => {
        if (user) {
            // Si está autenticado, va a su dashboard según rol
            navigate(user.role === 'admin' ? '/admin' : '/padre');
        } else {
            // Si no está autenticado, va al login
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf0 100%)' }}>
            {/* Navegación */}
            <nav className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo - ahora va a about (misma página) */}
                        <div className="flex items-center cursor-default">
                            <img src="/logo.png" alt="Logo Nuggets" 
                                 className="h-10 w-auto object-contain mr-2"
                                 onError={(e) => {
                                     e.target.onerror = null;
                                     e.target.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23111827\' rx=\'20\'/%3E%3Ctext x=\'50\' y=\'68\' font-size=\'32\' text-anchor=\'middle\' fill=\'%23FAC100\' font-family=\'Montserrat\' font-weight=\'bold\'%3EN%3C/text%3E%3C/svg%3E';
                                 }}
                            />
                            <div className="font-['Montserrat']">
                                <span className="font-bold text-xs tracking-wider text-gray-600 block leading-tight">ACADEMIA DE BALONCESTO</span>
                                <span className="font-black text-xl text-[#FAC100] block leading-tight">NUGGET'S</span>
                            </div>
                        </div>
                        
                        {/* Botón volver - ahora usa la función handleBackToHome */}
                        <button 
                            onClick={handleBackToHome}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-[#FAC100] hover:text-gray-800 transition font-medium"
                        >
                            <i className="fas fa-arrow-left"></i>
                            <span className="hidden sm:inline">Volver al inicio</span>
                            <span className="sm:hidden">Volver</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Resto del contenido igual... */}
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16 fade-enter">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-['Montserrat'] mb-4">
                        Sobre <span className="text-[#FAC100]">Nugget's</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
                        Formando campeones dentro y fuera de la cancha desde hace más de una década
                    </p>
                </div>
            </div>

            {/* Contenido Principal */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                
                {/* Misión */}
                <div className="mb-12 fade-enter" style={{ animationDelay: '0.2s' }}>
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden card-hover">
                        <div className="bg-gradient-to-r from-[#FAC100] to-[#f59e0b] p-6 sm:p-8">
                            <div className="flex items-center gap-4">
                                <div className="section-icon bg-white rounded-full p-4 shadow-lg">
                                    <i className="fas fa-bullseye text-4xl text-gray-800"></i>
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-black font-['Montserrat'] text-gray-800">Misión</h2>
                            </div>
                        </div>
                        <div className="p-6 sm:p-8">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Proporcionar una formación integral en baloncesto de alto nivel, desarrollando las habilidades técnicas, 
                                tácticas y físicas de nuestros jugadores, mientras fomentamos valores como el trabajo en equipo, 
                                la disciplina, el respeto y la superación personal. Nos comprometemos a crear un ambiente positivo 
                                donde cada deportista pueda alcanzar su máximo potencial tanto dentro como fuera de la cancha.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Visión */}
                <div className="mb-12 fade-enter" style={{ animationDelay: '0.4s' }}>
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden card-hover">
                        <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 sm:p-8">
                            <div className="flex items-center gap-4">
                                <div className="section-icon bg-[#FAC100] rounded-full p-4 shadow-lg">
                                    <i className="fas fa-eye text-4xl text-gray-800"></i>
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-black font-['Montserrat'] text-white">Visión</h2>
                            </div>
                        </div>
                        <div className="p-6 sm:p-8">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Ser reconocidos como la academia de baloncesto líder en la región, destacando por la excelencia 
                                en la formación de deportistas de alto rendimiento. Aspiramos a ser un referente en la enseñanza 
                                del baloncesto, contribuyendo al desarrollo del deporte a nivel local, nacional e internacional, 
                                y siendo una cantera constante de talento para ligas profesionales y competiciones de primer nivel.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Objetivos */}
                <div className="fade-enter" style={{ animationDelay: '0.6s' }}>
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden card-hover">
                        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 sm:p-8">
                            <div className="flex items-center gap-4">
                                <div className="section-icon bg-white rounded-full p-4 shadow-lg">
                                    <i className="fas fa-trophy text-4xl text-blue-600"></i>
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-black font-['Montserrat'] text-white">Objetivos</h2>
                            </div>
                        </div>
                        <div className="p-6 sm:p-8">
                            <div className="grid gap-6">
                                {/* Objetivo 1 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-[#FAC100] to-[#f59e0b] rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-basketball-ball text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Desarrollo Técnico y Táctico</h3>
                                        <p className="text-gray-600">
                                            Mejorar continuamente las habilidades individuales y colectivas de nuestros jugadores 
                                            mediante programas de entrenamiento personalizados y de última generación.
                                        </p>
                                    </div>
                                </div>

                                {/* Objetivo 2 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-users text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Formación en Valores</h3>
                                        <p className="text-gray-600">
                                            Inculcar valores fundamentales como el respeto, la responsabilidad, el trabajo en equipo 
                                            y el fair play, formando no solo atletas, sino también personas íntegras.
                                        </p>
                                    </div>
                                </div>

                                {/* Objetivo 3 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-green-500 to-green-700 rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-chart-line text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Competencia de Alto Nivel</h3>
                                        <p className="text-gray-600">
                                            Participar en torneos y competiciones regionales, nacionales e internacionales, 
                                            preparando a nuestros equipos para enfrentar los más altos desafíos deportivos.
                                        </p>
                                    </div>
                                </div>

                                {/* Objetivo 4 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-graduation-cap text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Becas y Oportunidades</h3>
                                        <p className="text-gray-600">
                                            Facilitar oportunidades de becas deportivas y conexiones con instituciones educativas 
                                            y clubes profesionales para el desarrollo futuro de nuestros talentos.
                                        </p>
                                    </div>
                                </div>

                                {/* Objetivo 5 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-red-500 to-red-700 rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-heartbeat text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Bienestar Integral</h3>
                                        <p className="text-gray-600">
                                            Promover hábitos de vida saludables, incluyendo nutrición adecuada, prevención de lesiones 
                                            y apoyo psicológico para el bienestar completo de nuestros deportistas.
                                        </p>
                                    </div>
                                </div>

                                {/* Objetivo 6 */}
                                <div className="flex gap-4 items-start group">
                                    <div className="flex-shrink-0 bg-gradient-to-br from-orange-500 to-orange-700 rounded-full w-12 h-12 flex items-center justify-center shadow-md group-hover:scale-110 transition">
                                        <i className="fas fa-hands-helping text-white text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Comunidad y Compromiso Social</h3>
                                        <p className="text-gray-600">
                                            Construir una comunidad sólida de jugadores, familias y seguidores, mientras participamos 
                                            activamente en iniciativas sociales que beneficien a nuestra comunidad local.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Estadísticas destacadas */}
                <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 fade-enter" style={{ animationDelay: '0.8s' }}>
                    <div className="bg-white rounded-xl shadow-lg p-6 text-center card-hover">
                        <div className="text-4xl font-black text-[#FAC100] mb-2">10+</div>
                        <div className="text-gray-600 font-medium">Años de Experiencia</div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 text-center card-hover">
                        <div className="text-4xl font-black text-[#FAC100] mb-2">500+</div>
                        <div className="text-gray-600 font-medium">Jugadores Formados</div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 text-center card-hover">
                        <div className="text-4xl font-black text-[#FAC100] mb-2">25+</div>
                        <div className="text-gray-600 font-medium">Campeonatos Ganados</div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 text-center card-hover">
                        <div className="text-4xl font-black text-[#FAC100] mb-2">15+</div>
                        <div className="text-gray-600 font-medium">Entrenadores Certificados</div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-[#111827] text-white mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/10">
                        {/* Logo Footer */}
                        <div>
                            <img src="/logo.png" alt="Logo Nuggets" 
                                 className="h-16 w-auto object-contain mb-3"
                                 onError={(e) => {
                                     e.target.onerror = null;
                                     e.target.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%23FAC100\' rx=\'20\'/%3E%3Ctext x=\'50\' y=\'68\' font-size=\'32\' text-anchor=\'middle\' fill=\'%23111827\' font-family=\'Montserrat\' font-weight=\'bold\'%3EN%3C/text%3E%3C/svg%3E';
                                 }}
                            />
                            <div className="font-['Montserrat']">
                                <div className="font-bold text-sm tracking-wider text-gray-300">ACADEMIA DE BALONCESTO</div>
                                <div className="font-black text-3xl text-[#FAC100]">NUGGET'S</div>
                            </div>
                        </div>
                        
                        {/* Info Footer */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            <div>
                                <h4 className="text-[#FAC100] font-semibold mb-3 flex items-center gap-2">
                                    <i className="fas fa-map-marker-alt"></i> Ubicación
                                </h4>
                                <p className="text-sm opacity-80">Av. Deportiva #123</p>
                                <p className="text-sm opacity-80">Col. Centro, CDMX</p>
                            </div>
                            <div>
                                <h4 className="text-[#FAC100] font-semibold mb-3 flex items-center gap-2">
                                    <i className="fas fa-phone"></i> Contacto
                                </h4>
                                <p className="text-sm opacity-80">Tel: (55) 1234-5678</p>
                                <p className="text-sm opacity-80">info@nuggetsacademia.com</p>
                            </div>
                            <div>
                                <h4 className="text-[#FAC100] font-semibold mb-3 flex items-center gap-2">
                                    <i className="fas fa-clock"></i> Horarios
                                </h4>
                                <p className="text-sm opacity-80">Lun - Vie: 8:00 - 20:00</p>
                                <p className="text-sm opacity-80">Sábados: 9:00 - 14:00</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FAC100] transition">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FAC100] transition">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FAC100] transition">
                                <i className="fab fa-whatsapp"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FAC100] transition">
                                <i className="fab fa-youtube"></i>
                            </a>
                        </div>
                        <p className="text-sm opacity-60 text-center">
                            © 2026 Academia Nuggets. Un sistema diseñado por <span className="text-[#FAC100] font-bold">G&A Solutions</span>. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};