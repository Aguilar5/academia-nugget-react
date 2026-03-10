import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';  // Cambiado: layout con minúscula
import { KPICards } from '../components/admin/KPICards';
import { ValidationTable } from '../components/admin/ValidationTable';
import { AssociatedAccounts } from '../components/admin/AssociatedAccounts';
import { DebtorsList } from '../components/admin/DebtorsList';
import { api } from '../services/api';

export const AdminDashboard = () => {
    const [adminData, setAdminData] = useState({
        kpis: { income: 0, activeStudents: 0, pendingValidations: 0 },
        validations: [],
        associatedAccounts: [],
        debtors: [],
        totalDebt: 0,
        debtorCount: 0
    });

    const loadData = async () => {
        try {
            const data = await api.getAdminData();
            setAdminData(data);
        } catch (error) {
            console.error('Error loading admin data:', error);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleApprove = async (paymentId) => {
        try {
            await api.processPayment(paymentId, 'approve');
            await loadData();
        } catch (error) {
            console.error('Error approving payment:', error);
        }
    };

    const handleReject = async (paymentId) => {
        try {
            await api.processPayment(paymentId, 'reject');
            await loadData();
        } catch (error) {
            console.error('Error rejecting payment:', error);
        }
    };

    const handleViewTicket = (paymentId) => {
        alert(`Ticket #${paymentId} - Demo: En producción aquí se mostraría la imagen del comprobante`);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <KPICards data={adminData.kpis} />

                <ValidationTable
                    validations={adminData.validations}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onViewTicket={handleViewTicket}
                />

                <AssociatedAccounts accounts={adminData.associatedAccounts} />

                <DebtorsList
                    debtors={adminData.debtors}
                    totalDebt={adminData.totalDebt}
                    debtorCount={adminData.debtorCount}
                />

                {/* Export Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
                    <h2 className="text-xl font-bold text-[#111827] mb-4 flex items-center gap-2">
                        <i className="fas fa-download text-[#FAC100]"></i> Exportar Información
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-md transition card-hover">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl">
                                <i className="fas fa-file-excel text-emerald-600"></i>
                            </div>
                            <div className="flex-1">
                                <h5 className="font-semibold text-[#111827]">Reporte de Pagos</h5>
                                <p className="text-xs text-gray-500">Exporta todos los pagos con filtros por fecha</p>
                            </div>
                            <button className="px-4 py-2 bg-[#FAC100] text-white rounded-lg text-sm hover:bg-[#e0ac00] transition flex items-center gap-2">
                                <i className="fas fa-download"></i> Excel
                            </button>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-md transition card-hover">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl">
                                <i className="fas fa-file-csv text-[#FAC100]"></i>
                            </div>
                            <div className="flex-1">
                                <h5 className="font-semibold text-[#111827]">Lista de Deportistas</h5>
                                <p className="text-xs text-gray-500">Información completa de todos los alumnos</p>
                            </div>
                            <button className="px-4 py-2 bg-[#FAC100] text-white rounded-lg text-sm hover:bg-[#e0ac00] transition flex items-center gap-2">
                                <i className="fas fa-download"></i> CSV
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};