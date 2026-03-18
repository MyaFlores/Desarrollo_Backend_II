/**
 * Módulo para manejar la interfaz de usuario
 */
const UI = {
    // Elementos del DOM
    elementos: {
        form: document.getElementById('empleadoForm'),
        nombre: document.getElementById('nombre'),
        puesto: document.getElementById('puesto'),
        salario: document.getElementById('salario'),
        empleadosLista: document.getElementById('empleadosLista'),
        sinEmpleados: document.getElementById('sinEmpleados'),
        mensajeInfo: document.getElementById('mensajeInfo'),
        contador: document.getElementById('contadorEmpleados'),
        filtroPuesto: document.getElementById('filtroPuesto'),
        btnFiltrar: document.getElementById('btnFiltrar'),
        btnOrdenarAsc: document.getElementById('btnOrdenarAsc'),
        btnOrdenarDesc: document.getElementById('btnOrdenarDesc'),
        btnMostrarTodos: document.getElementById('btnMostrarTodos')
    },

    // Mostrar mensaje temporal
    mostrarMensaje(mensaje, tipo = 'info') {
        const mensajeDiv = this.elementos.mensajeInfo;
        mensajeDiv.textContent = mensaje;
        mensajeDiv.className = `alert alert-${tipo}`;
        mensajeDiv.style.display = 'block';
        
        setTimeout(() => {
            mensajeDiv.style.display = 'none';
        }, 3000);
    },

    // Actualizar contador de empleados
    actualizarContador(cantidad) {
        this.elementos.contador.textContent = `${cantidad} empleado${cantidad !== 1 ? 's' : ''}`;
    },

    // Mostrar empleados en la tabla
    mostrarEmpleados(empleados) {
        const tbody = this.elementos.empleadosLista;
        const sinEmpleados = this.elementos.sinEmpleados;
        
        // Limpiar tabla
        tbody.innerHTML = '';
        
        if (!empleados || empleados.length === 0) {
            // Mostrar mensaje de sin empleados
            sinEmpleados.style.display = 'block';
            this.actualizarContador(0);
            return;
        }
        
        // Ocultar mensaje de sin empleados
        sinEmpleados.style.display = 'none';
        
        // Crear filas para cada empleado
        empleados.forEach(emp => {
            const info = emp.obtenerInfo ? emp.obtenerInfo() : emp;
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td><small class="text-muted">${info.id.substring(0, 8)}...</small></td>
                <td><strong>${info.nombre}</strong></td>
                <td><span class="badge bg-info">${info.puesto}</span></td>
                <td>${info.salarioFormateado || info.salario.toLocaleString('es-MX', {style: 'currency', currency: 'MXN'})}</td>
                <td>
                    <button class="btn btn-sm btn-danger btn-eliminar" data-id="${info.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(fila);
        });
        
        // Agregar eventos a los botones de eliminar
        document.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('¿Estás seguro de eliminar este empleado?')) {
                    App.eliminarEmpleado(id);
                }
            });
        });
        
        this.actualizarContador(empleados.length);
    },

    // Mostrar resultado de filtro
    mostrarResultadoFiltro(resultados, filtro) {
        if (resultados.length === 0) {
            this.mostrarMensaje(`No se encontraron empleados con el puesto "${filtro}"`, 'warning');
        } else {
            this.mostrarMensaje(`Se encontraron ${resultados.length} empleado(s)`, 'success');
        }
        this.mostrarEmpleados(resultados);
    },

    // Limpiar formulario
    limpiarFormulario() {
        this.elementos.form.reset();
    },

    // Obtener datos del formulario
    obtenerDatosFormulario() {
        return {
            nombre: this.elementos.nombre.value.trim(),
            puesto: this.elementos.puesto.value,
            salario: this.elementos.salario.value
        };
    },

    // Validar formulario
    validarFormulario() {
        const datos = this.obtenerDatosFormulario();
        
        if (!datos.nombre || datos.nombre.length < 3) {
            this.mostrarMensaje('El nombre debe tener al menos 3 caracteres', 'danger');
            return false;
        }
        
        if (!datos.puesto) {
            this.mostrarMensaje('Debes seleccionar un puesto', 'danger');
            return false;
        }
        
        if (!datos.salario || datos.salario <= 0) {
            this.mostrarMensaje('El salario debe ser mayor a 0', 'danger');
            return false;
        }
        
        return true;
    }
};