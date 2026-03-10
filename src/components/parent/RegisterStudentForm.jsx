import React, { useState } from 'react';
import { formatters } from '../../utils/formatters';

export const RegisterStudentForm = ({ onSubmit, loading }) => {
    const [formData, setFormData] = useState({
        nombres: '',
        apellidos: '',
        curp: '',
        fechaNacimiento: '',
        peso: '',
        estatura: '',
        domicilio: '',
        colegio: '',
        grado: '',
        equipos: '',
        nombrePadre: '',
        nombreMadre: '',
        telefonoPadre: '',
        telefonoMadre: '',
        condiciones: ''
    });
    const [photoPreview, setPhotoPreview] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name.includes('nombre') || name.includes('apellidos') || name.includes('curp') || name.includes('domicilio') || name.includes('colegio') || name.includes('equipos') || name.includes('condiciones')
                ? value.toUpperCase()
                : value
        }));
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('La imagen no debe superar los 5MB');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const requiredFields = ['nombres', 'apellidos', 'curp', 'fechaNacimiento', 'nombrePadre', 'nombreMadre', 'telefonoPadre', 'telefonoMadre'];
    const isFormValid = requiredFields.every(field => formData[field]?.trim());

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Player Photo */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Foto del Jugador *
                    </label>
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50">
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                                ) : (
                                    <i className="fas fa-user text-4xl text-gray-400"></i>
                                )}
                            </div>
                        </div>
                        <div className="flex-1">
                            <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#FAC100] transition cursor-pointer bg-gray-50/50 block">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    className="hidden"
                                    disabled={loading}
                                />
                                <i className="fas fa-camera text-3xl text-[#FAC100] mb-2"></i>
                                <p className="text-sm font-medium text-gray-700">
                                    Clic para subir foto del jugador
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    JPG, PNG o JPEG (max 5MB)
                                </p>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Form Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombres *
                        </label>
                        <input
                            type="text"
                            name="nombres"
                            value={formData.nombres}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Apellidos *
                        </label>
                        <input
                            type="text"
                            name="apellidos"
                            value={formData.apellidos}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            CURP *
                        </label>
                        <input
                            type="text"
                            name="curp"
                            value={formData.curp}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Fecha de Nacimiento *
                        </label>
                        <input
                            type="date"
                            name="fechaNacimiento"
                            value={formData.fechaNacimiento}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Peso (kg)
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            name="peso"
                            value={formData.peso}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Estatura (cm)
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            name="estatura"
                            value={formData.estatura}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Domicilio
                        </label>
                        <input
                            type="text"
                            name="domicilio"
                            value={formData.domicilio}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Colegio donde estudia
                        </label>
                        <input
                            type="text"
                            name="colegio"
                            value={formData.colegio}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Grado
                        </label>
                        <select
                            name="grado"
                            value={formData.grado}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        >
                            <option value="">Seleccionar grado</option>
                            <option value="1° Primaria">1° Primaria</option>
                            <option value="2° Primaria">2° Primaria</option>
                            <option value="3° Primaria">3° Primaria</option>
                            <option value="4° Primaria">4° Primaria</option>
                            <option value="5° Primaria">5° Primaria</option>
                            <option value="6° Primaria">6° Primaria</option>
                            <option value="1° Secundaria">1° Secundaria</option>
                            <option value="2° Secundaria">2° Secundaria</option>
                            <option value="3° Secundaria">3° Secundaria</option>
                            <option value="Preparatoria">Preparatoria</option>
                        </select>
                    </div>

                    <div></div>

                    <div className="md:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Equipos en donde ha jugado o juega
                        </label>
                        <textarea
                            rows="2"
                            name="equipos"
                            value={formData.equipos}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre del Padre *
                        </label>
                        <input
                            type="text"
                            name="nombrePadre"
                            value={formData.nombrePadre}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre de la Madre *
                        </label>
                        <input
                            type="text"
                            name="nombreMadre"
                            value={formData.nombreMadre}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div></div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Teléfono del Padre *
                        </label>
                        <input
                            type="tel"
                            name="telefonoPadre"
                            value={formData.telefonoPadre}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Teléfono de la Madre *
                        </label>
                        <input
                            type="tel"
                            name="telefonoMadre"
                            value={formData.telefonoMadre}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div></div>

                    <div className="md:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            ¿Padece alguna condición o enfermedad?
                        </label>
                        <textarea
                            rows="3"
                            name="condiciones"
                            value={formData.condiciones}
                            onChange={handleInputChange}
                            className="uppercase-input w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#FAC100] focus:border-transparent"
                            placeholder="Especificar condiciones médicas, alergias, etc."
                            disabled={loading}
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="w-full md:w-auto px-8 py-3 bg-[#FAC100] hover:bg-[#e0ac00] text-[#111827] font-semibold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <i className="fas fa-spinner fa-spin"></i>
                        ) : (
                            <i className="fas fa-save"></i>
                        )}
                        {loading ? 'Guardando...' : 'Guardar Registro'}
                    </button>
                </div>
            </form>
        </div>
    );
};