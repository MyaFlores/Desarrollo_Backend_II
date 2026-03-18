const App = {
    tienda: null,
    
    // Inicializar aplicación
    init() {
        // Crear tienda
        this.tienda = new Tienda('Mi Tienda');
        
        // Cargar datos guardados
        this.tienda.cargarDeLocalStorage();
        
        // Configurar eventos
        this.configurarEventos();
        
        // Mostrar empleados
        UI.mostrarEmpleados(this.tienda.empleados);
    },
    
    // Configurar todos los event listeners
    configurarEventos() {
        // Evento de agregar empleado
        UI.elementos.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.agregarEmpleado();
        });
        
        // Evento de filtrar
        UI.elementos.btnFiltrar.addEventListener('click', () => {
            this.filtrarEmpleados();
        });
        
        // Evento de ordenar ascendente
        UI.elementos.btnOrdenarAsc.addEventListener('click', () => {
            this.ordenarEmpleados(true);
        });
        
        // Evento de ordenar descendente
        UI.elementos.btnOrdenarDesc.addEventListener('click', () => {
            this.ordenarEmpleados(false);
        });
        
        // Evento de mostrar todos
        UI.elementos.btnMostrarTodos.addEventListener('click', () => {
            this.mostrarTodos();
        });
        
        // Evento de filtro por Enter
        UI.elementos.filtroPuesto.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.filtrarEmpleados();
            }
        });
    },
    
    // Método para agregar empleado
    agregarEmpleado() {
        // Validar formulario
        if (!UI.validarFormulario()) {
            return;
        }
        
        // Obtener datos
        const datos = UI.obtenerDatosFormulario();
        
        try {
            // Crear empleado
            const empleado = new Empleado(
                datos.nombre,
                datos.puesto,
                parseFloat(datos.salario)
            );
            
            // Agregar a la tienda
            this.tienda.agregarEmpleado(empleado);
            
            // Guardar en localStorage
            this.tienda.guardarEnLocalStorage();
            
            // Actualizar UI
            UI.mostrarEmpleados(this.tienda.empleados);
            UI.limpiarFormulario();
            UI.mostrarMensaje('Empleado agregado exitosamente', 'success');
            
        } catch (error) {
            UI.mostrarMensaje(error.message, 'danger');
        }
    },
    
    // Método para eliminar empleado
    eliminarEmpleado(id) {
        const eliminado = this.tienda.eliminarEmpleado(id);
        
        if (eliminado) {
            // Guardar cambios
            this.tienda.guardarEnLocalStorage();
            
            // Actualizar UI
            UI.mostrarEmpleados(this.tienda.empleados);
            UI.mostrarMensaje('Empleado eliminado correctamente', 'warning');
        }
    },
    
    // Método para filtrar empleados
    filtrarEmpleados() {
        const puesto = UI.elementos.filtroPuesto.value;
        
        if (!puesto) {
            UI.mostrarMensaje('Selecciona un puesto para filtrar', 'info');
            return;
        }
        
        const filtrados = this.tienda.filtrarPorPuesto(puesto);
        UI.mostrarResultadoFiltro(filtrados, puesto);
    },
    
    // Método para ordenar empleados
    ordenarEmpleados(ascendente = true) {
        const ordenados = this.tienda.ordenarPorSalario(ascendente);
        UI.mostrarEmpleados(ordenados);
        UI.mostrarMensaje(
            `Empleados ordenados por salario (${ascendente ? 'menor a mayor' : 'mayor a menor'})`,
            'info'
        );
    },
    
    // Método para mostrar todos los empleados
    mostrarTodos() {
        UI.elementos.filtroPuesto.value = '';
        UI.mostrarEmpleados(this.tienda.empleados);
        UI.mostrarMensaje('Mostrando todos los empleados', 'info');
    }
};

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});