import React from 'react';
import { formatters } from '../../utils/formatters';

export const ValidationTable = ({ validations, onApprove, onReject, onViewTicket }) => {
    if (!validations || validations.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <i className="fas fa-check-circle text-5xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">No hay pagos pendientes de validación</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-[#111827] mb-4 flex items-center gap-2">
                <i className="fas fa-check-circle text-[#FAC100]"></i> 
                Centro de Validación
            </h2>
            <div className="table-responsive">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="text-left p-3 font-semibold text-[#111827]">Fecha</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Padre</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Alumno</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Concepto</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Ver Ticket</th>
                            <th className="text-left p-3 font-semibold text-[#111827]">Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {validations.map((validation) => (
                            <tr key={validation.id} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="p-3">{validation.date}</td>
                                <td className="p-3 font-medium">{validation.parent}</td>
                                <td className="p-3">{validation.student}</td>
                                <td className="p-3">{validation.concept}</td>
                                <td className="p-3">
                                    <button
                                        onClick={() => onViewTicket(validation.id)}
                                        className="text-[#FAC100] hover:underline flex items-center gap-1"
                                    >
                                        <i className="fas fa-image"></i> Ver
                                    </button>
                                </td>
                                <td className="p-3">
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onApprove(validation.id)}
                                            className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold hover:bg-emerald-600 hover:text-white transition"
                                        >
                                            <i className="fas fa-check mr-1"></i> Aprobar
                                        </button>
                                        <button
                                            onClick={() => onReject(validation.id)}
                                            className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded-lg text-xs font-semibold hover:bg-rose-600 hover:text-white transition"
                                        >
                                            <i className="fas fa-times mr-1"></i> Rechazar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};