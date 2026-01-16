const { useState } = React;

// Iconos SVG simples
const Plus = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const Edit2 = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;
const Trash2 = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const AlertCircle = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const Pill = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>;
const Activity = () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const FileText = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const Settings = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

const CardexHospitalario = () => {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [turnos, setTurnos] = useState([]);
  const [pisos, setPisos] = useState([]);

  const [configuracion, setConfiguracion] = useState({
    ubicacion: "Hospital General",
    piso: "2",
    turno: "Matutino",
    camasDisponibles: "20"
  });

  const [mostrarConfiguracion, setMostrarConfiguracion] = useState(false);
  const [pacienteDetalle, setPacienteDetalle] = useState(null);

  // Cargar ubicaciones y turnos desde archivos de texto
  React.useEffect(() => {
    fetch('ubicaciones.txt')
      .then(response => response.text())
      .then(data => {
        const listaUbicaciones = data.split('\n').map(u => u.trim()).filter(u => u.length > 0);
        setUbicaciones(listaUbicaciones);
      })
      .catch(error => console.error('Error cargando ubicaciones:', error));

    fetch('turnos.txt')
      .then(response => response.text())
      .then(data => {
        const listaTurnos = data.split('\n').map(t => t.trim()).filter(t => t.length > 0);
        setTurnos(listaTurnos);
      })
      .catch(error => console.error('Error cargando turnos:', error));
    
    fetch('pisos.txt')
      .then(response => response.text())
      .then(data => {
        const listaPisos = data.split('\n').map(p => p.trim()).filter(p => p.length > 0);
        // Eliminar duplicados usando Set
        const pisosSinDuplicados = [...new Set(listaPisos)];
        setPisos(pisosSinDuplicados);
      })
      .catch(error => console.error('Error cargando pisos:', error));  }, []);

  const [pacientes, setPacientes] = useState([
    {
      id: 1,
      nombre: "María González López",
      edad: 65,
      sexo: "F",
      cama: "201-A",
      historia: "HC-2024-001234",
      ingreso: "2024-12-28",
      medico: "Dr. Ramírez",
      diagnostico: "Neumonía adquirida en comunidad",
      alergias: "Penicilina",
      dxIngreso: "Insuficiencia respiratoria aguda",
      valoracion: "Paciente consciente, orientado, con dificultad respiratoria moderada",
      pendientes: "Esperar resultados de cultivo, evaluar respuesta a tratamiento",
      especialista: "Neumología - Dr. García",
      aislamiento: "Respiratorio",
      comentarios: "Paciente con buena evolución, continuar con tratamiento actual"
    },
    {
      id: 2,
      nombre: "Juan Pérez Martínez",
      edad: 52,
      sexo: "M",
      cama: "201-B",
      historia: "HC-2024-001567",
      ingreso: "2024-12-29",
      medico: "Dra. Silva",
      diagnostico: "Post-operatorio colecistectomía",
      alergias: "Ninguna conocida",
      dxIngreso: "Colelitiasis complicada",
      valoracion: "Post-quirúrgico inmediato, herida limpia, sin signos de infección",
      pendientes: "Control de laboratorio post-operatorio, iniciar vía oral",
      especialista: "Cirugía General - Dra. Rodríguez",
      aislamiento: "Ninguno",
      comentarios: "Postoperatorio sin complicaciones, buen control del dolor"
    },
    {
      id: 3,
      nombre: "Ana Martínez Ruiz",
      edad: 38,
      sexo: "F",
      cama: "202-A",
      historia: "HC-2024-001890",
      ingreso: "2025-01-02",
      medico: "Dr. Torres",
      diagnostico: "Diabetes descompensada",
      alergias: "Sulfamidas, Yodo",
      dxIngreso: "Cetoacidosis diabética",
      valoracion: "Paciente estable, respondiendo a insulinoterapia, glucemias en descenso",
      pendientes: "Control de electrolitos, ajustar dosis de insulina",
      especialista: "Endocrinología - Dr. Morales",
      aislamiento: "Ninguno",
      comentarios: "Requiere educación diabética antes del alta"
    },
    {
      id: 4,
      nombre: "Carlos Fernández López",
      edad: 70,
      sexo: "M",
      cama: "202-B",
      historia: "HC-2024-002145",
      ingreso: "2025-01-03",
      medico: "Dra. Mendoza",
      diagnostico: "Insuficiencia cardíaca congestiva",
      alergias: "AAS (Aspirina), AINEs",
      dxIngreso: "ICC descompensada, edema pulmonar",
      valoracion: "Paciente con disnea moderada, estertores bibasales, edema en MMII",
      pendientes: "Ecocardiograma pendiente, ajustar diuréticos según balance hídrico",
      especialista: "Cardiología - Dr. Vargas",
      aislamiento: "Contacto",
      comentarios: "Vigilar estrictamente balance hídrico y saturación de oxígeno"
    },
    {
      id: 5,
      nombre: "Lucía Rodríguez Santos",
      edad: 45,
      sexo: "F",
      cama: "203-A",
      historia: "HC-2024-002389",
      ingreso: "2025-01-04",
      medico: "Dr. Castillo",
      diagnostico: "Pielonefritis aguda",
      alergias: "Cefalosporinas, Contrastes yodados",
      dxIngreso: "Infección del tracto urinario complicada",
      valoracion: "Paciente con fiebre, dolor en flanco derecho, leucocitosis",
      pendientes: "Urocultivo en proceso, evaluación por Urología",
      especialista: "Nefrología - Dra. Herrera",
      aislamiento: "Estricto",
      comentarios: "Iniciar antibiótico alternativo por alergias documentadas"
    }
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    edad: "",
    sexo: "M",
    cama: "",
    letraCama: "A",
    historia: "",
    ingreso: new Date().toISOString().split('T')[0],
    medico: "",
    diagnostico: "",
    alergias: "",
    dxIngreso: "",
    valoracion: "",
    pendientes: "",
    especialista: "",
    aislamiento: "Ninguno",
    comentarios: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const abrirFormulario = () => {
    setFormData({
      nombre: "",
      edad: "",
      sexo: "M",
      cama: "",
      historia: "",
      ingreso: new Date().toISOString().split('T')[0],
      medico: "",
      diagnostico: "",
      alergias: "",
      dxIngreso: "",
      valoracion: "",
      pendientes: "",
      especialista: "",
      aislamiento: "Ninguno",
      comentarios: ""
    });
    setPacienteSeleccionado(null);
    setMostrarFormulario(true);
  };

  const editarPaciente = (paciente) => {
    // Separar número de cama y letra
    const camaPartes = paciente.cama.split('-');
    const numeroCama = camaPartes[0] || paciente.cama;
    const letraCama = camaPartes[1] || 'A';

    setFormData({
      nombre: paciente.nombre,
      edad: paciente.edad,
      sexo: paciente.sexo,
      cama: numeroCama,
      letraCama: letraCama,
      historia: paciente.historia,
      ingreso: paciente.ingreso,
      medico: paciente.medico,
      diagnostico: paciente.diagnostico,
      alergias: paciente.alergias || "",
      dxIngreso: paciente.dxIngreso || "",
      valoracion: paciente.valoracion || "",
      pendientes: paciente.pendientes || "",
      especialista: paciente.especialista || "",
      aislamiento: paciente.aislamiento,
      comentarios: paciente.comentarios || ""
    });
    setPacienteSeleccionado(paciente.id);
    setMostrarFormulario(true);
  };

  const eliminarPaciente = (id) => {
    if (window.confirm('¿Está seguro que desea eliminar este paciente del cardex?')) {
      setPacientes(pacientes.filter(p => p.id !== id));
    }
  };

  const guardarPaciente = () => {
    // Combinar número de cama con letra
    const camaCompleta = `${formData.cama}-${formData.letraCama}`;

    if (pacienteSeleccionado) {
      setPacientes(pacientes.map(p =>
        p.id === pacienteSeleccionado
          ? {
            ...formData,
            cama: camaCompleta,
            id: pacienteSeleccionado
          }
          : p
      ));
    } else {
      const nuevoPaciente = {
        ...formData,
        cama: camaCompleta,
        id: pacientes.length > 0 ? Math.max(...pacientes.map(p => p.id)) + 1 : 1
      };
      setPacientes([...pacientes, nuevoPaciente]);
    }
    setMostrarFormulario(false);
    setPacienteSeleccionado(null);
  };

  const getAislamientoColor = (aislamiento) => {
    switch (aislamiento) {
      case "Estricto": return "bg-red-100 text-red-800 border-red-300";
      case "Respiratorio": return "bg-orange-100 text-orange-800 border-orange-300";
      case "Contacto": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Ninguno": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-full mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-indigo-900 flex items-center gap-2">
                <Activity />
                Cardex Digital
              </h1>
              <div className="flex items-center gap-4 mt-2 text-gray-600">
                <span className="flex items-center gap-1">
                  <strong>Ubicación:</strong> {configuracion.ubicacion}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <strong>Piso:</strong> {configuracion.piso}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <strong>Turno:</strong> {configuracion.turno}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 bg-indigo-100 px-3 py-1 rounded-lg">
                  <strong className="text-indigo-800">Ocupadas:</strong> 
                  <span className="font-bold text-indigo-700">{pacientes.length}</span>
                </span>
                <span className="flex items-center gap-1 bg-green-100 px-3 py-1 rounded-lg">
                  <strong className="text-green-800">Total:</strong> 
                  <span className="font-bold text-green-700">{configuracion.camasDisponibles}</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMostrarConfiguracion(true)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg flex items-center gap-2 font-semibold transition-colors shadow-md"
              >
                <Settings />
                Configuración
              </button>
              <button
                onClick={abrirFormulario}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition-colors shadow-md"
              >
                <Plus />
                Nuevo Paciente
              </button>
              <div className="text-right">
                <p className="text-sm text-gray-500">Fecha: {new Date().toLocaleDateString('es-ES')}</p>
                <p className="text-sm text-gray-500">Hora: {new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Configuración */}
        {mostrarConfiguracion && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full">
              <div className="bg-gray-600 text-white p-6 rounded-t-lg">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Settings />
                  Configuración del Cardex
                </h2>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación / Hospital</label>
                    <select
                      value={configuracion.ubicacion}
                      onChange={(e) => setConfiguracion({ ...configuracion, ubicacion: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                    >
                      {ubicaciones.map((ub, index) => (
                        <option key={index} value={ub}>{ub}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Piso</label>
                    <select
                      value={configuracion.piso}
                      onChange={(e) => setConfiguracion({ ...configuracion, piso: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                    >
                      {pisos.map((piso, index) => (
                        <option key={index} value={piso}>{piso}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Turno</label>
                    <select
                      value={configuracion.turno}
                      onChange={(e) => setConfiguracion({ ...configuracion, turno: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                    >
                      {turnos.map((turno, index) => (
                        <option key={index} value={turno}>{turno}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad de Camas Disponibles</label>
                    <input
                      type="number"
                      value={configuracion.camasDisponibles}
                      onChange={(e) => setConfiguracion({ ...configuracion, camasDisponibles: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                      placeholder="Ej: 20"
                      min="1"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-b-lg flex justify-end gap-3">
                <button
                  onClick={() => setMostrarConfiguracion(false)}
                  className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Formulario Modal */}
        {mostrarFormulario && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8">
              <div className="bg-indigo-600 text-white p-6 rounded-t-lg">
                <h2 className="text-2xl font-bold">
                  {pacienteSeleccionado ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
                </h2>
              </div>

              <div className="p-6 max-h-[70vh] overflow-y-auto">
                <div className="space-y-6">
                  {/* Datos personales */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Datos Personales</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo *</label>
                        <input
                          type="text"
                          name="nombre"
                          value={formData.nombre}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Edad *</label>
                          <input
                            type="number"
                            name="edad"
                            value={formData.edad}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Sexo *</label>
                          <select
                            name="sexo"
                            value={formData.sexo}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          >
                            <option value="M">M</option>
                            <option value="F">F</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">N° Historia Clínica *</label>
                        <input
                          type="text"
                          name="historia"
                          value={formData.historia}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          placeholder="HC-2024-000000"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-5 gap-4">
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Cama *</label>
                          <select
                            name="cama"
                            value={formData.cama}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required
                          >
                            <option value="">Seleccionar cama</option>
                            {Array.from({ length: parseInt(configuracion.camasDisponibles) }, (_, i) => i + 1).map(num => {
                              const camaNumero = `${configuracion.piso}${num.toString().padStart(2, '0')}`;
                              // Verificar si esta cama tiene ambas letras ocupadas (A y B)
                              const camaAOcupada = pacientes.some(p => p.cama === `${camaNumero}-A` && p.id !== pacienteSeleccionado);
                              const camaBOcupada = pacientes.some(p => p.cama === `${camaNumero}-B` && p.id !== pacienteSeleccionado);
                              const ambosOcupados = camaAOcupada && camaBOcupada;

                              // Solo mostrar si no están ambos ocupados
                              if (ambosOcupados) return null;

                              return (
                                <option key={camaNumero} value={camaNumero}>
                                  {camaNumero}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Letra *</label>
                          <select
                            name="letraCama"
                            value={formData.letraCama}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required
                            disabled={!formData.cama}
                          >
                            {['A', 'B'].map(letra => {
                              const camaCompleta = `${formData.cama}-${letra}`;
                              const estaOcupada = pacientes.some(p => p.cama === camaCompleta && p.id !== pacienteSeleccionado);

                              if (estaOcupada) return null;

                              return <option key={letra} value={letra}>{letra}</option>;
                            })}
                          </select>
                        </div>
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Ingreso *</label>
                          <input
                            type="date"
                            name="ingreso"
                            value={formData.ingreso}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Información clínica */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Información Clínica</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Médico Tratante *</label>
                        <input
                          type="text"
                          name="medico"
                          value={formData.medico}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Antecedentes *</label>
                        <textarea
                          name="diagnostico"
                          value={formData.diagnostico}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          rows="2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-red-700 mb-1">⚠️ Alergias</label>
                        <input
                          type="text"
                          name="alergias"
                          value={formData.alergias}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-red-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-red-50"
                          placeholder="Ninguna conocida"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Aislamiento *</label>
                        <select
                          name="aislamiento"
                          value={formData.aislamiento}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                          <option value="Ninguno">Sin Aislamiento</option>
                          <option value="Contacto">Aislamiento de Contacto</option>
                          <option value="Respiratorio">Aislamiento Respiratorio</option>
                          <option value="Estricto">Aislamiento Estricto</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* DX Ingreso */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">DX Ingreso</h3>
                    <textarea
                      name="dxIngreso"
                      value={formData.dxIngreso}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      rows="2"
                      placeholder="Diagnóstico principal al momento del ingreso..."
                    />
                  </div>

                  {/* Valoración */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Valoración</h3>
                    <textarea
                      name="valoracion"
                      value={formData.valoracion}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      rows="3"
                      placeholder="Valoración del estado actual del paciente..."
                    />
                  </div>

                  {/* Pendientes */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Pendientes</h3>
                    <textarea
                      name="pendientes"
                      value={formData.pendientes}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      rows="2"
                      placeholder="Estudios pendientes, procedimientos por realizar..."
                    />
                  </div>

                  {/* Especialista */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Especialista</h3>
                    <input
                      type="text"
                      name="especialista"
                      value={formData.especialista}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Ej: Cardiología - Dr. López"
                    />
                  </div>

                  {/* Comentarios */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-3">Comentarios / Observaciones</h3>
                    <textarea
                      name="comentarios"
                      value={formData.comentarios}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Observaciones adicionales sobre el paciente..."
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-b-lg flex justify-end gap-3">
                <button
                  onClick={() => setMostrarFormulario(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={guardarPaciente}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium"
                >
                  {pacienteSeleccionado ? 'Actualizar Paciente' : 'Guardar Paciente'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Diagrama de Camas */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
          {pacientes.map(paciente => (
            <div
              key={paciente.id}
              onClick={() => setPacienteDetalle(paciente)}
              className={`rounded-lg shadow-md p-3 border-2 transition-all hover:shadow-lg cursor-pointer ${paciente.aislamiento === "Estricto"
                ? "bg-red-50 border-red-500"
                : paciente.aislamiento === "Respiratorio"
                  ? "bg-orange-50 border-orange-500"
                  : paciente.aislamiento === "Contacto"
                    ? "bg-yellow-50 border-yellow-500"
                    : "bg-green-50 border-green-500"
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-800">{paciente.cama}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${paciente.aislamiento === "Estricto"
                  ? "bg-red-500 text-white"
                  : paciente.aislamiento === "Respiratorio"
                    ? "bg-orange-500 text-white"
                    : paciente.aislamiento === "Contacto"
                      ? "bg-yellow-500 text-white"
                      : "bg-green-500 text-white"
                  }`}>
                  {paciente.aislamiento}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-800 truncate" title={paciente.nombre}>
                  {paciente.nombre}
                </p>
                <p className="text-xs text-gray-700 line-clamp-2" title={paciente.diagnostico}>
                  {paciente.diagnostico}
                </p>
                {paciente.alergias && paciente.alergias !== "Ninguna conocida" && (
                  <div className="mt-1.5 pt-1.5 border-t border-gray-200">
                    <div className="flex items-center gap-1">
                      <AlertCircle />
                      <span className="text-xs font-bold text-red-600">ALERGIA:</span>
                    </div>
                    <p className="text-xs text-red-700 font-semibold line-clamp-1" title={paciente.alergias}>
                      {paciente.alergias}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Detalle del Paciente */}
        {pacienteDetalle && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setPacienteDetalle(null)}>
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6 rounded-t-lg sticky top-0 z-10">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-bold">{pacienteDetalle.nombre}</h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getAislamientoColor(pacienteDetalle.aislamiento)}`}>
                        {pacienteDetalle.aislamiento}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                      <div>
                        <span className="opacity-80">Cama:</span> <strong>{pacienteDetalle.cama}</strong>
                      </div>
                      <div>
                        <span className="opacity-80">Edad:</span> <strong>{pacienteDetalle.edad} años ({pacienteDetalle.sexo})</strong>
                      </div>
                      <div>
                        <span className="opacity-80">HC:</span> <strong>{pacienteDetalle.historia}</strong>
                      </div>
                      <div>
                        <span className="opacity-80">Ingreso:</span> <strong>{pacienteDetalle.ingreso}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => {
                        editarPaciente(pacienteDetalle);
                        setPacienteDetalle(null);
                      }}
                      className="p-2 hover:bg-indigo-800 rounded-lg transition-colors"
                      title="Editar paciente"
                    >
                      <Edit2 />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('¿Está seguro de eliminar este paciente?')) {
                          eliminarPaciente(pacienteDetalle.id);
                          setPacienteDetalle(null);
                        }
                      }}
                      className="p-2 hover:bg-red-600 rounded-lg transition-colors"
                      title="Eliminar paciente"
                    >
                      <Trash2 />
                    </button>
                    <button
                      onClick={() => setPacienteDetalle(null)}
                      className="p-2 hover:bg-indigo-800 rounded-lg transition-colors"
                      title="Cerrar"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Información General */}
                  <div className="space-y-4">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <FileText />
                        Antecedentes
                      </h3>
                      <p className="text-gray-900">{pacienteDetalle.diagnostico}</p>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <AlertCircle />
                        Alergias
                      </h3>
                      <p className="text-gray-900">{pacienteDetalle.alergias}</p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 p-4 rounded-lg border-2 border-yellow-400 shadow-md">
                      <h3 className="font-bold text-gray-800 mb-2 text-lg">Médico Tratante</h3>
                      <p className="text-gray-900 font-semibold text-lg">{pacienteDetalle.medico}</p>
                    </div>
                  </div>

                  {/* Diagnóstico de Ingreso */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-2">DX Ingreso</h3>
                    <p className="text-gray-900">{pacienteDetalle.dxIngreso}</p>
                  </div>
                </div>

                {/* Valoración */}
                <div className="bg-indigo-50 p-4 rounded-lg mt-6">
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Activity />
                    Valoración
                  </h3>
                  <p className="text-gray-900">{pacienteDetalle.valoracion}</p>
                </div>

                {/* Pendientes y Especialista */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-2">Pendientes</h3>
                    <p className="text-gray-900">{pacienteDetalle.pendientes}</p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <Pill />
                      Especialista
                    </h3>
                    <p className="text-gray-900">{pacienteDetalle.especialista}</p>
                  </div>
                </div>

                {/* Comentarios */}
                {pacienteDetalle.comentarios && (
                  <div className="bg-gray-50 p-4 rounded-lg mt-6">
                    <h3 className="font-semibold text-gray-700 mb-2">Comentarios / Observaciones</h3>
                    <p className="text-gray-900 whitespace-pre-wrap">{pacienteDetalle.comentarios}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>Sistema de Gestión Hospitalaria - Última actualización: {new Date().toLocaleString('es-ES')}</p>
        </div>
      </div>
    </div>
  );
};

// Renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CardexHospitalario />);
