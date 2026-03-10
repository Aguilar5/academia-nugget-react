import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { BottomNav } from '../components/layout/BottomNav';
import { StudentCard } from '../components/parent/StudentCard';
import { PaymentForm } from '../components/parent/PaymentForm';
import { PaymentHistory } from '../components/parent/PaymentHistory';
import { RegisterStudentForm } from '../components/parent/RegisterStudentForm';
import { api } from '../services/api';
import { formatters } from '../utils/formatters';

export const ParentDashboard = () => {
    const [activeScreen, setActiveScreen] = useState('inicio');
    const [loading, setLoading] = useState(false);
    const [parentData, setParentData] = useState({
        students: [],
        payments: [],
        totalDebt: 0,
        totalPaid: 0,
        totalPending: 0
    });
    const [selectedStudentForPayment, setSelectedStudentForPayment] = useState(null);

    // Escuchar eventos de navegación desde el Navbar
    useEffect(() => {
        const handleNavigate = (e) => {
            setActiveScreen(e.detail);
        };

        window.addEventListener('parentNavigate', handleNavigate);
        return () => window.removeEventListener('parentNavigate', handleNavigate);
    }, []);

    const loadData = async () => {
        try {
            const data = await api.getParentData();
            setParentData(data);
        } catch (error) {
            console.error('Error loading parent data:', error);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handlePayNow = (student) => {
        setSelectedStudentForPayment(student);
        setActiveScreen('pagar');
    };

    const handleSubmitPayment = async (paymentData) => {
        setLoading(true);
        try {
            await api.submitPayment(paymentData);
            await loadData();
            setActiveScreen('historial');
            setSelectedStudentForPayment(null);
        } catch (error) {
            console.error('Error submitting payment:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterStudent = async (studentData) => {
        setLoading(true);
        try {
            await api.registerStudent(studentData);
            await loadData();
            setActiveScreen('inicio');
        } catch (error) {
            console.error('Error registering student:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            
            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24">
                {activeScreen === 'inicio' && (
                    <div>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                            <h2 className="text-2xl font-bold text-[#111827]">Mis Jugadores</h2>
                            <div className="bg-gradient-to-r from-[#111827] to-gray-800 rounded-xl p-4 text-white mt-4 md:mt-0 md:w-64">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm opacity-90">Total Adeudos</span>
                                    <span className="text-xl font-bold text-[#FAC100]">
                                        {formatters.money(parentData.totalDebt)}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {parentData.students.map(student => (
                                <StudentCard
                                    key={student.id}
                                    student={student}
                                    onPay={handlePayNow}
                                />
                            ))}
                            {parentData.students.length === 0 && (
                                <div className="col-span-3 text-center py-12">
                                    <i className="fas fa-users text-5xl text-gray-300 mb-4"></i>
                                    <p className="text-gray-500">No hay jugadores registrados</p>
                                    <button 
                                        onClick={() => setActiveScreen('registro')}
                                        className="mt-4 px-6 py-2 bg-[#FAC100] text-[#111827] rounded-lg hover:bg-[#e0ac00] transition"
                                    >
                                        Registrar Jugador
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeScreen === 'pagar' && (
                    <div>
                        <h2 className="text-2xl font-bold text-[#111827] mb-6">Registrar Pago</h2>
                        <PaymentForm
                            students={parentData.students}
                            onSubmit={handleSubmitPayment}
                            loading={loading}
                            initialStudent={selectedStudentForPayment}
                        />
                    </div>
                )}

                {activeScreen === 'historial' && (
                    <div>
                        <h2 className="text-2xl font-bold text-[#111827] mb-6">Historial de Pagos</h2>
                        <PaymentHistory payments={parentData.payments} />
                    </div>
                )}

                {activeScreen === 'registro' && (
                    <div>
                        <h2 className="text-2xl font-bold text-[#111827] mb-6">Registro de Jugador</h2>
                        <RegisterStudentForm
                            onSubmit={handleRegisterStudent}
                            loading={loading}
                        />
                    </div>
                )}
            </div>

            <BottomNav activeScreen={activeScreen} onScreenChange={setActiveScreen} />
        </div>
    );
};