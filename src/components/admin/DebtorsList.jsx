import React from 'react';
import { formatters } from '../../utils/formatters';

export const DebtorsList = ({ debtors, totalDebt, debtorCount }) => {
    if (!debtors || debtors.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <i className="fas fa-smile text-5xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">¡No hay morosos!</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-[#111827] mb-4 flex items-center gap-2">
                <i className="fas fa-exclamation-triangle text-rose-500"></i> 
                Morosos (Adeudos Pendientes)
            </h2>
            <div className="space-y-3">
                {debtors.map((debtor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                            <p className="font-semibold text-[#111827]">{debtor.parent}</p>
                            <p className="text-xs text-gray-500">
                                Adeudo: {formatters.money(debtor.debt)} · {debtor.days} días
                            </p>
                        </div>
                        <button
                            className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 hover:bg-emerald-600 hover:text-white transition flex items-center justify-center"
                            title="Enviar recordatorio por WhatsApp"
                        >
                            <i className="fab fa-whatsapp"></i>
                        </button>
                    </div>
                ))}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total adeudos:</span>
                    <span className="font-bold text-[#111827]">{formatters.money(totalDebt)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                    {debtorCount} familias con pagos pendientes
                </p>
            </div>
        </div>
    );
};