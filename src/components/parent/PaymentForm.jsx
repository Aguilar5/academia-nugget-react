import React, { useState, useEffect } from 'react';
import { formatters } from '../../utils/formatters';

export const PaymentForm = ({ students, onSubmit, loading, initialStudent }) => {
    const [selectedStudent, setSelectedStudent] = useState('');
    const [concept, setConcept] = useState('');
    const [month, setMonth] = useState('');
    const [receiptUploaded, setReceiptUploaded] = useState(false);

    useEffect(() => {
        if (initialStudent) {
            setSelectedStudent(initialStudent.id.toString());
        }
    }, [initialStudent]);

    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    const generateMonthOptions = () => {
        let options = [];
        for (let i = -6; i <= 6; i++) {
            const date = new Date(currentYear, currentMonth + i, 1);
            const year = date.getFullYear();
            const month = date.getMonth();
            const monthName = months[month];
            const value = `${monthName.toLowerCase()}-${year}`;
            const display = `${monthName} ${year}`;
            options.push({ value, display });
        }
        return options;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedStudent || !concept || !month || !receiptUploaded) return;
        
        const student = students.find(s => s.id.toString() === selectedStudent);
        onSubmit({
            studentId: selectedStudent,
            studentName: student?.name,
            concept,
            month
        });
    };

    const selectedStudentObj = students.find(s => s.id.toString() === selectedStudent);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column - Form */}
            <div className="md:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Seleccionar Alumno *
                            </label>
                            <select
                                value={selectedStudent}
                                onChange={(e) => setSelectedStudent(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                                disabled={loading}
                            >
                                <option value="">Seleccionar alumno</option>
                                {students.map(s => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Concepto de Pago *
                            </label>
                            <input
                                type="text"
                                value={concept}
                                onChange={(e) => setConcept(e.target.value.toUpperCase())}
                                className="uppercase-input w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                                placeholder="COLEGIATURA, UNIFORME, ETC."
                                disabled={loading}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mes a Pagar *
                            </label>
                            <select
                                value={month}
                                onChange={(e) => setMonth(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                                disabled={loading}
                            >
                                <option value="">Seleccionar mes</option>
                                {generateMonthOptions().map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.display}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Dropzone */}
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Subir comprobante
                        </label>
                        <div
                            onClick={() => !loading && setReceiptUploaded(true)}
                            className={`border-2 border-dashed rounded-xl p-8 text-center transition cursor-pointer ${
                                receiptUploaded
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'border-gray-300 hover:border-[#FAC100] bg-gray-50/50'
                            }`}
                        >
                            {receiptUploaded ? (
                                <>
                                    <i className="fas fa-file-invoice text-4xl text-emerald-500 mb-3"></i>
                                    <p className="text-sm font-medium text-emerald-700">
                                        Comprobante cargado con éxito
                                    </p>
                                    <p className="text-xs text-emerald-600 mt-1">
                                        Recibo_transferencia.pdf
                                    </p>
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-camera text-4xl text-[#FAC100] mb-3"></i>
                                    <p className="text-sm font-medium text-gray-700">
                                        Toca para subir recibo
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        JPG, PNG o PDF (max 10MB)
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column - Summary */}
            <div className="md:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-20">
                    <h3 className="text-lg font-bold text-[#111827] mb-4">Resumen del Pago</h3>
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Alumno seleccionado:</span>
                            <span className="font-medium text-[#111827]">
                                {selectedStudentObj?.name || '-'}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Concepto:</span>
                            <span className="font-medium text-[#111827]">{concept || '-'}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Mes:</span>
                            <span className="font-medium text-[#111827]">
                                {month ? month.split('-').join(' ') : '-'}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Monto:</span>
                            <span className="font-bold text-[#111827]">$1,200 MXN</span>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedStudent || !concept || !month || !receiptUploaded || loading}
                            className="w-full bg-[#FAC100] hover:bg-[#e0ac00] text-[#111827] font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                                <i className="fas fa-paper-plane"></i>
                            )}
                            {loading ? 'Procesando...' : 'Enviar Comprobante'}
                        </button>
                        <p className="text-xs text-gray-400 text-center mt-4">
                            El comprobante será validado por el administrador
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};