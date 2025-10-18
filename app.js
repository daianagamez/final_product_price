// Calculadora de Precios Finales - Versión Interfaz Web

class CalculadoraPrecios {
    constructor() {
        this.datosProducto = null;
        this.ganancias = null;
        this.initializeEventListeners();
    }

    // Inicializar event listeners
    initializeEventListeners() {
        // Formulario principal
        document.getElementById('productForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.calcularPrecioFinal();
        });

        // Formulario de ventas
        document.getElementById('ventasForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.calcularGanancias();
        });

        // Botón nuevo cálculo
        document.getElementById('nuevoCalculo').addEventListener('click', () => {
            this.resetearAplicacion();
        });

        // Validación en tiempo real
        this.setupRealTimeValidation();
    }

    // Configurar validación en tiempo real
    setupRealTimeValidation() {
        const inputs = document.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });
    }

    // Validar entrada individual
    validateInput(input) {
        const value = parseFloat(input.value);
        const min = parseFloat(input.getAttribute('min')) || 0;
        
        if (input.value === '') {
            input.classList.remove('error', 'success');
            return;
        }

        if (isNaN(value) || value < min) {
            input.classList.add('error');
            input.classList.remove('success');
        } else {
            input.classList.remove('error');
            input.classList.add('success');
        }
    }

    // Calcular precio final
    calcularPrecioFinal() {
        try {
            // Obtener valores del formulario
            const costoMateriaPrima = parseFloat(document.getElementById('costoMateriaPrima').value);
            const margenGanancia = parseFloat(document.getElementById('margenGanancia').value);
            const porcentajeImpuestos = parseFloat(document.getElementById('porcentajeImpuestos').value);

            // Validar datos
            if (!this.validarDatos(costoMateriaPrima, margenGanancia, porcentajeImpuestos)) {
                return;
            }

            // Calcular precio final
            const precioSinImpuestos = costoMateriaPrima * (1 + margenGanancia / 100);
            const impuestos = precioSinImpuestos * (porcentajeImpuestos / 100);
            const precioFinal = precioSinImpuestos + impuestos;

            // Guardar datos para uso posterior
            this.datosProducto = {
                costoMateriaPrima,
                margenGanancia,
                porcentajeImpuestos,
                precioSinImpuestos,
                impuestos,
                precioFinal
            };

            // Mostrar resultados
            this.mostrarResultados();
            
            // Mostrar sección de ventas
            this.mostrarSeccionVentas();

        } catch (error) {
            this.mostrarError('Error al calcular el precio final: ' + error.message);
        }
    }

    // Validar datos de entrada
    validarDatos(costoMateriaPrima, margenGanancia, porcentajeImpuestos) {
        if (isNaN(costoMateriaPrima) || costoMateriaPrima <= 0) {
            this.mostrarError('El costo de materia prima debe ser mayor a 0.');
            return false;
        }

        if (isNaN(margenGanancia) || margenGanancia < 0) {
            this.mostrarError('El margen de ganancia no puede ser negativo.');
            return false;
        }

        if (isNaN(porcentajeImpuestos) || porcentajeImpuestos < 0) {
            this.mostrarError('El porcentaje de impuestos no puede ser negativo.');
            return false;
        }

        return true;
    }

    // Mostrar resultados del cálculo
    mostrarResultados() {
        const resultados = this.datosProducto;

        document.getElementById('costoResultado').textContent = `$${resultados.costoMateriaPrima.toFixed(2)}`;
        document.getElementById('margenResultado').textContent = `${resultados.margenGanancia}%`;
        document.getElementById('precioSinImpuestos').textContent = `$${resultados.precioSinImpuestos.toFixed(2)}`;
        document.getElementById('impuestos').textContent = `$${resultados.impuestos.toFixed(2)}`;
        document.getElementById('precioFinal').textContent = `$${resultados.precioFinal.toFixed(2)}`;

        // Mostrar sección de resultados
        document.getElementById('resultados').style.display = 'block';
    }

    // Mostrar sección de ventas
    mostrarSeccionVentas() {
        document.getElementById('ventasSection').style.display = 'block';
    }

    // Calcular ganancias
    calcularGanancias() {
        try {
            const cantidadVentas = parseInt(document.getElementById('cantidadVentas').value);

            if (isNaN(cantidadVentas) || cantidadVentas < 0) {
                this.mostrarError('Por favor, ingresa un número válido de ventas.');
                return;
            }

            // Calcular ganancias
            const gananciaPorUnidad = this.datosProducto.precioFinal - this.datosProducto.costoMateriaPrima;
            const gananciaTotal = gananciaPorUnidad * cantidadVentas;

            this.ganancias = {
                gananciaPorUnidad,
                gananciaTotal,
                cantidadVentas
            };

            // Mostrar resultados de ganancias
            this.mostrarGanancias();
            
            // Mostrar resumen final
            this.mostrarResumenFinal();

        } catch (error) {
            this.mostrarError('Error al calcular las ganancias: ' + error.message);
        }
    }

    // Mostrar ganancias
    mostrarGanancias() {
        document.getElementById('gananciaPorUnidad').textContent = `$${this.ganancias.gananciaPorUnidad.toFixed(2)}`;
        document.getElementById('cantidadVentasResultado').textContent = this.ganancias.cantidadVentas;
        document.getElementById('gananciaTotal').textContent = `$${this.ganancias.gananciaTotal.toFixed(2)}`;

        document.getElementById('gananciasResultados').style.display = 'block';
    }

    // Mostrar resumen final
    mostrarResumenFinal() {
        document.getElementById('resumenPrecioVenta').textContent = `$${this.datosProducto.precioFinal.toFixed(2)}`;
        document.getElementById('resumenCosto').textContent = `$${this.datosProducto.costoMateriaPrima.toFixed(2)}`;
        document.getElementById('resumenGananciaUnidad').textContent = `$${this.ganancias.gananciaPorUnidad.toFixed(2)}`;
        document.getElementById('resumenVentas').textContent = this.ganancias.cantidadVentas;
        document.getElementById('resumenGananciaTotal').textContent = `$${this.ganancias.gananciaTotal.toFixed(2)}`;

        document.getElementById('resumenFinal').style.display = 'block';
        document.getElementById('nuevoCalculo').style.display = 'block';
    }

    // Mostrar error
    mostrarError(mensaje) {
        // Crear o actualizar mensaje de error
        let errorDiv = document.getElementById('errorMessage');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.id = 'errorMessage';
            errorDiv.className = 'error-message show';
            document.querySelector('.form-section').appendChild(errorDiv);
        }
        
        errorDiv.textContent = mensaje;
        errorDiv.classList.add('show');

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            errorDiv.classList.remove('show');
        }, 5000);
    }

    // Resetear aplicación
    resetearAplicacion() {
        // Limpiar formularios
        document.getElementById('productForm').reset();
        document.getElementById('ventasForm').reset();

        // Ocultar secciones
        document.getElementById('resultados').style.display = 'none';
        document.getElementById('ventasSection').style.display = 'none';
        document.getElementById('gananciasResultados').style.display = 'none';
        document.getElementById('resumenFinal').style.display = 'none';
        document.getElementById('nuevoCalculo').style.display = 'none';

        // Limpiar clases de validación
        const inputs = document.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.classList.remove('error', 'success');
        });

        // Limpiar datos
        this.datosProducto = null;
        this.ganancias = null;

        // Ocultar mensajes de error
        const errorDiv = document.getElementById('errorMessage');
        if (errorDiv) {
            errorDiv.classList.remove('show');
        }

        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new CalculadoraPrecios();
});
