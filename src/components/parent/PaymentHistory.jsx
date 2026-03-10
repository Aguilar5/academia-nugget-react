import React from 'react';
import { formatters } from '../../utils/formatters';

export const PaymentHistory = ({ payments }) => {
    const totalPaid = payments
        .filter(p => p.status === 'Aprobado')
        .reduce((sum, p) => sum + p.amount, 0);
    
    const totalPending = payments
        .filter(p => p.status === 'Pendiente')
        .reduce((sum, p) => sum + p.amount, 0);

    if (!payments || payments.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <i className="fas fa-receipt text-5xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">No hay pagos registrados</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="text-left p-4 text-sm font-semibold text-[#111827]">Fecha</th>
                            <th className="text-left p-4 text-sm font-semibold text-[#111827]">Hijo</th>
                            <th className="text-left p-4 text-sm font-semibold text-[#111827]">Concepto</th>
                            <th className="text-left p-4 text-sm font-semibold text-[#111827]">Monto</th>
                            <th className="text-left p-4 text-sm font-semibold text-[#111827]">Estado</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {payments.map(payment => (
                            <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 text-sm">{payment.date}</td>
                                <td className="p-4 font-medium">{payment.student}</td>
                                <td className="p-4 text-sm">{payment.concept}</td>
                                <td className="p-4 text-sm font-semibold">{formatters.money(payment.amount)}</td>
                                <td className="p-4">
                                    <span className={`${
                                        payment.status === 'Aprobado' 
                                            ? 'bg-emerald-100 text-emerald-700' 
                                            : 'bg-amber-100 text-amber-700'
                                    } px-3 py-1 rounded-full text-xs`}>
                                        {payment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Timeline */}
            <div className="md:hidden p-5 space-y-4">
                {payments.map(payment => (
                    <div key={payment.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                        <div className={`w-10 h-10 rounded-full ${
                            payment.status === 'Aprobado' 
                                ? 'bg-emerald-100 text-emerald-600' 
                                : 'bg-amber-100 text-amber-600'
                        } flex items-center justify-center`}>
                            <i className={`fas ${payment.status === 'Aprobado' ? 'fa-check' : 'fa-clock'}`}></i>
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-[#111827]">
                                {payment.student} - {payment.concept}
                            </p>
                            <p className="text-xs text-gray-500">
                                {payment.date} · {formatters.money(payment.amount)}
                            </p>
                        </div>
                        <span className={`text-xs ${
                            payment.status === 'Aprobado' 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-amber-100 text-amber-700'
                        } px-2 py-1 rounded-full`}>
                            {payment.status}
                        </span>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total pagado:</span>
                    <span className="font-bold text-[#111827]">{formatters.money(totalPaid)}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">En revisión:</span>
                    <span className="font-bold text-amber-600">{formatters.money(totalPending)}</span>
                </div>
            </div>
        </div>
    );
};