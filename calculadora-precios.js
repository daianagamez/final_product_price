// Calculadora de Precios Finales desde consola

const readline = require('readline');

// Configuración de la interfaz de consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para hacer preguntas al usuario
function preguntar(consulta) {
    return new Promise((resolve) => {
        rl.question(consulta, (respuesta) => {
            resolve(respuesta);
        });
    });
}

// Función para calcular el precio final
function calcularPrecioFinal(costoMateriaPrima, margenGanancia, porcentajeImpuestos) {
    // Calcular el precio de venta sin impuestos
    const precioSinImpuestos = costoMateriaPrima * (1 + margenGanancia / 100);
    
    // Calcular los impuestos
    const impuestos = precioSinImpuestos * (porcentajeImpuestos / 100);
    
    // Calcular el precio final
    const precioFinal = precioSinImpuestos + impuestos;
    
    return {
        costoMateriaPrima,
        margenGanancia,
        porcentajeImpuestos,
        precioSinImpuestos,
        impuestos,
        precioFinal
    };
}

// Función para calcular ganancias esperadas
function calcularGananciasEsperadas(precioFinal, costoMateriaPrima, cantidadVentas) {
    const gananciaPorUnidad = precioFinal - costoMateriaPrima;
    const gananciaTotal = gananciaPorUnidad * cantidadVentas;
    
    return {
        gananciaPorUnidad,
        gananciaTotal,
        cantidadVentas
    };
}

// Función principal
async function main() {
    console.log('=== CALCULADORA DE PRECIOS FINALES ===\n');
    
    try {
        // Solicitar datos del producto
        console.log('Por favor, ingresa los siguientes datos del producto:\n');
        
        const costoMateriaPrima = parseFloat(await preguntar('Costo de materia prima ($): '));
        const margenGanancia = parseFloat(await preguntar('Margen de ganancia deseado (%): '));
        const porcentajeImpuestos = parseFloat(await preguntar('Porcentaje de impuestos (%): '));
        
        // Validar que los valores sean números válidos
        if (isNaN(costoMateriaPrima) || isNaN(margenGanancia) || isNaN(porcentajeImpuestos)) {
            throw new Error('Por favor, ingresa valores numéricos válidos.');
        }
        
        if (costoMateriaPrima <= 0) {
            throw new Error('El costo de materia prima debe ser mayor a 0.');
        }
        
        if (margenGanancia < 0) {
            throw new Error('El margen de ganancia no puede ser negativo.');
        }
        
        if (porcentajeImpuestos < 0) {
            throw new Error('El porcentaje de impuestos no puede ser negativo.');
        }
        
        // Calcular el precio final
        const resultado = calcularPrecioFinal(costoMateriaPrima, margenGanancia, porcentajeImpuestos);
        
        // Mostrar resultados
        console.log('\n=== RESULTADOS DEL CÁLCULO ===');
        console.log(`Costo de materia prima: $${resultado.costoMateriaPrima.toFixed(2)}`);
        console.log(`Margen de ganancia: ${resultado.margenGanancia}%`);
        console.log(`Precio sin impuestos: $${resultado.precioSinImpuestos.toFixed(2)}`);
        console.log(`Impuestos (${resultado.porcentajeImpuestos}%): $${resultado.impuestos.toFixed(2)}`);
        console.log(`PRECIO FINAL: $${resultado.precioFinal.toFixed(2)}`);
        
        // Preguntar por las ventas esperadas
        console.log('\n=== CÁLCULO DE GANANCIAS ESPERADAS ===');
        const cantidadVentas = parseInt(await preguntar('\n¿Cuántas ventas del producto esperas realizar? '));
        
        if (isNaN(cantidadVentas) || cantidadVentas < 0) {
            throw new Error('Por favor, ingresa un número válido de ventas.');
        }
        
        // Calcular ganancias esperadas
        const ganancias = calcularGananciasEsperadas(resultado.precioFinal, resultado.costoMateriaPrima, cantidadVentas);
        
        // Mostrar resultados de ganancias
        console.log('\n=== GANANCIAS ESPERADAS ===');
        console.log(`Ganancia por unidad: $${ganancias.gananciaPorUnidad.toFixed(2)}`);
        console.log(`Cantidad de ventas: ${ganancias.cantidadVentas}`);
        console.log(`GANANCIA TOTAL ESPERADA: $${ganancias.gananciaTotal.toFixed(2)}`);
        
        // Mostrar resumen final
        console.log('\n=== RESUMEN FINAL ===');
        console.log(`Precio de venta por unidad: $${resultado.precioFinal.toFixed(2)}`);
        console.log(`Costo por unidad: $${resultado.costoMateriaPrima.toFixed(2)}`);
        console.log(`Ganancia por unidad: $${ganancias.gananciaPorUnidad.toFixed(2)}`);
        console.log(`Ventas esperadas: ${ganancias.cantidadVentas}`);
        console.log(`GANANCIA TOTAL: $${ganancias.gananciaTotal.toFixed(2)}`);
        
    } catch (error) {
        console.error('\n❌ Error:', error.message);
    } finally {
        rl.close();
    }
}

// Ejecutar la aplicación
main();
