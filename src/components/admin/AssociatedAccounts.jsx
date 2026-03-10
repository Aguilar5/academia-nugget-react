import React from 'react';

export const AssociatedAccounts = ({ accounts }) => {
    if (!accounts || accounts.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <i className="fas fa-users text-5xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">No hay cuentas asociadas</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-[#111827] mb-4 flex items-center gap-2">
                <i className="fas fa-users-cog text-[#FAC100]"></i> 
                Cuentas Asociadas
            </h2>
            <div className="table-responsive">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="text-left p-3 font-semibold text-[#111827]">Correo</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Usuario (Padre)</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Nombre de Jugador Registrado</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Teléfono</th>
                        </tr>
                    </thead>
                    <tbody>
                        {accounts.map((account, index) => (
                            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="p-3">{account.email}</td>
                                <td className="p-3 font-medium">{account.parent}</td>
                                <td className="p-3">{account.student}</td>
                                <td className="p-3">{account.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};