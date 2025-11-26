const crearTarea = (titulo, descripcion = "", estado = "Pendiente", vencimiento = null, dificultad = "Fácil") => ({
  id: generarId(),
  titulo: titulo.trim().slice(0, 100),
  descripcion: descripcion.trim().slice(0, 500),
  estado,
  creadaEn: new Date().toISOString(),
  ultimaEdicion: new Date().toISOString(),
  vencimiento,
  dificultad,
});

const agregarTarea = (lista, titulo, descripcion, estado, vencimiento, dificultad) =>
  [...lista, crearTarea(titulo, descripcion, estado, vencimiento, dificultad)];

const eliminarTarea = (lista, id) => lista.filter(t => t.id !== id);

const actualizarTarea = (lista, id, cambios) =>
  lista.map(t => t.id === id ? { ...t, ...cambios, ultimaEdicion: new Date().toISOString() } : t);

const filtrarPorEstado = (lista, estado) => lista.filter(t => t.estado === estado);

const filtrarPorTitulo = (lista, texto) =>
  lista.filter(t => t.titulo.toLowerCase().includes(texto.toLowerCase()));

const ordenarPorVencimiento = (lista) =>
  [...lista].sort((a, b) => new Date(a.vencimiento || 0) - new Date(b.vencimiento || 0));

const ordenarPorDificultad = (lista) => {
  const orden = { "Fácil": 1, "Medio": 2, "Difícil": 3 };
  return [...lista].sort((a, b) => orden[a.dificultad] - orden[b.dificultad]);
};

const componer = (...funcs) => (x) => funcs.reduce((v, f) => f(v), x);

const filtrarPorCampo = (campo) => (valor) =>
  (lista) => lista.filter(t => String(t[campo]).toLowerCase() === String(valor).toLowerCase());

let contador = 0;
const generarId = () => `T-${Date.now()}-${++contador}`;

let lista = [];
lista = agregarTarea(lista, "Estudiar programación funcional", "Repasar funciones puras", "Pendiente", "2025-12-01", "Medio");
lista = agregarTarea(lista, "Practicar ejercicios en JavaScript", "", "En Curso", "2025-12-05", "Difícil");
lista = agregarTarea(lista, "Enviar el trabajo", "Entrega final", "Pendiente", "2025-11-30", "Fácil");

lista = actualizarTarea(lista, lista[0].id, { estado: "Terminada" });
lista = eliminarTarea(lista, lista[2].id);

console.log("Todas:", lista);
console.log("Pendientes:", filtrarPorEstado(lista, "Pendiente"));
console.log("Ordenadas por vencimiento:", ordenarPorVencimiento(lista));
console.log("Ordenadas por dificultad:", ordenarPorDificultad(lista));

const filtroCompletadas = filtrarPorCampo("estado")("Terminada");
console.log("Completadas (currificación):", filtroCompletadas(lista));

const pipeline = componer(ordenarPorDificultad, filtrarPorTitulo(lista, "JavaScript"));
console.log("Pipeline composición:", pipeline(lista));
