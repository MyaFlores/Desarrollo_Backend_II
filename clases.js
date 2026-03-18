class Empleado {
    constructor(nombre, puesto, salario) {
        this._id = this.generarId();
        this._nombre = nombre;
        this._puesto = puesto;
        this._salario = parseFloat(salario);
    }

    // Getters
    get id() { return this._id; }
    get nombre() { return this._nombre; }
    get puesto() { return this._puesto; }
    get salario() { return this._salario; }

    // Setters con validaciones
    set nombre(nuevoNombre) {
        if (nuevoNombre && nuevoNombre.trim().length >= 3) {
            this._nombre = nuevoNombre.trim();
        } else {
            throw new Error("El nombre debe tener al menos 3 caracteres");
        }
    }

    set puesto(nuevoPuesto) {
        const puestosValidos = ['Vendedor', 'Cajero', 'Supervisor', 'Gerente', 'Almacenista'];
        if (puestosValidos.includes(nuevoPuesto)) {
            this._puesto = nuevoPuesto;
        } else {
            throw new Error("Puesto no válido");
        }
    }

    set salario(nuevoSalario) {
        const salarioNum = parseFloat(nuevoSalario);
        if (!isNaN(salarioNum) && salarioNum > 0) {
            this._salario = salarioNum;
        } else {
            throw new Error("El salario debe ser un número positivo");
        }
    }

    // Método para generar ID único
    generarId() {
        return 'EMP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // Método para obtener información formateada
    obtenerInfo() {
        return {
            id: this._id,
            nombre: this._nombre,
            puesto: this._puesto,
            salario: this._salario,
            salarioFormateado: this._salario.toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN'
            })
        };
    }

    // Método para convertir a JSON (para localStorage)
    toJSON() {
        return {
            id: this._id,
            nombre: this._nombre,
            puesto: this._puesto,
            salario: this._salario
        };
    }
}

/**
 * Clase Tienda - Gestiona la colección de empleados
 */
class Tienda {
    constructor(nombre) {
        this._nombre = nombre;
        this._empleados = [];
    }

    // Getters
    get nombre() { return this._nombre; }
    get empleados() { return [...this._empleados]; } // Retorna copia para no modificar original
    get totalEmpleados() { return this._empleados.length; }

    // Métodos de gestión
    agregarEmpleado(empleado) {
        if (!(empleado instanceof Empleado)) {
            throw new Error("Solo se pueden agregar objetos de tipo Empleado");
        }
        
        // Validar que no exista empleado con mismo ID
        const existe = this._empleados.some(e => e.id === empleado.id);
        if (existe) {
            throw new Error("Ya existe un empleado con ese ID");
        }
        
        this._empleados.push(empleado);
        return true;
    }

    eliminarEmpleado(id) {
        const index = this._empleados.findIndex(emp => emp.id === id);
        if (index !== -1) {
            this._empleados.splice(index, 1);
            return true;
        }
        return false;
    }

    obtenerEmpleado(id) {
        return this._empleados.find(emp => emp.id === id);
    }

    // Métodos de filtrado y ordenamiento
    filtrarPorPuesto(puesto) {
        if (!puesto || puesto === '') {
            return this._empleados;
        }
        return this._empleados.filter(emp => emp.puesto === puesto);
    }

    ordenarPorSalario(ascendente = true) {
        return [...this._empleados].sort((a, b) => {
            if (ascendente) {
                return a.salario - b.salario;
            } else {
                return b.salario - a.salario;
            }
        });
    }

    // Métodos para mostrar información
    mostrarTodos() {
        return this._empleados.map(emp => emp.obtenerInfo());
    }

    // Métodos para persistencia
    guardarEnLocalStorage() {
        const datos = this._empleados.map(emp => emp.toJSON());
        localStorage.setItem('tiendaEmpleados', JSON.stringify(datos));
        localStorage.setItem('tiendaNombre', this._nombre);
    }

    cargarDeLocalStorage() {
        const datos = localStorage.getItem('tiendaEmpleados');
        if (datos) {
            const empleadosData = JSON.parse(datos);
            this._empleados = empleadosData.map(data => {
                const emp = new Empleado(data.nombre, data.puesto, data.salario);
                emp._id = data.id; // Restaurar ID original
                return emp;
            });
        }
    }

    // Método para limpiar todos los empleados
    limpiarEmpleados() {
        this._empleados = [];
        this.guardarEnLocalStorage();
    }
}