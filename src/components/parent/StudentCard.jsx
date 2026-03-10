import React from 'react';
import { formatters } from '../../utils/formatters';

export const StudentCard = ({ student, onPay }) => {
    const getStatusBadge = () => {
        switch(student.status) {
            case 'Pagado':
                return (
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                        <i className="fas fa-check-circle"></i> Pagado
                    </span>
                );
            case 'Adeudo':
                return (
                    <span className="bg-rose-100 text-rose-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                        Adeudo: {formatters.money(student.amount)}
                    </span>
                );
            default:
                return (
                    <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                        <i className="fas fa-clock"></i> En Revisión
                    </span>
                );
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 card-hover">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="text-xl font-bold text-[#111827]">{student.name}</h3>
                    <p className="text-sm text-gray-500">
                        Categoría: {student.category} · #{student.number}
                    </p>
                </div>
                {getStatusBadge()}
            </div>
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                <span className="text-sm text-gray-600">
                    {student.status === 'Pagado' 
                        ? `Último pago: ${student.lastPayment}` 
                        : student.status === 'Adeudo' 
                        ? `Meses: ${student.debtMonths || 'Pendiente'}` 
                        : 'Comprobante enviado'}
                </span>
                {student.status === 'Adeudo' && (
                    <button 
                        onClick={() => onPay(student)}
                        className="bg-[#FAC100] hover:bg-[#e0ac00] text-[#111827] font-semibold py-2 px-4 rounded-lg text-sm transition flex items-center gap-2"
                    >
                        <i className="fas fa-credit-card"></i> Pagar
                    </button>
                )}
                {student.status !== 'Adeudo' && (
                    <span className="text-sm font-semibold text-[#111827]">
                        {formatters.money(student.amount)}
                    </span>
                )}
            </div>
        </div>
    );
};