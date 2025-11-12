// Calculadora Web Interactiva - JavaScript Externo

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos del DOM
    const form = document.getElementById('calculatorForm');
    const btnClear = document.getElementById('btnClear');
    const resultContainer = document.getElementById('resultContainer');
    const resultValue = document.getElementById('resultValue');
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');

    // Determinar qué operación realizar según la página actual
    const currentPage = window.location.pathname.split('/').pop();
    let operation = '';

    switch(currentPage) {
        case 'suma.html':
            operation = 'suma';
            break;
        case 'resta.html':
            operation = 'resta';
            break;
        case 'multiplicacion.html':
            operation = 'multiplicacion';
            break;
        case 'division.html':
            operation = 'division';
            break;
        case 'potencia.html':
            operation = 'potencia';
            break;
        default:
            operation = 'suma';
    }

    // Función para realizar el cálculo
    function calcular(num1, num2, operacion) {
        let resultado;

        switch(operacion) {
            case 'suma':
                resultado = num1 + num2;
                break;
            case 'resta':
                resultado = num1 - num2;
                break;
            case 'multiplicacion':
                resultado = num1 * num2;
                break;
            case 'division':
                if (num2 === 0) {
                    return { error: true, mensaje: 'Error: No se puede dividir entre cero' };
                }
                resultado = num1 / num2;
                break;
            case 'potencia':
                resultado = Math.pow(num1, num2);
                if (!isFinite(resultado)) {
                    return { error: true, mensaje: 'Error: Resultado no válido' };
                }
                break;
            default:
                return { error: true, mensaje: 'Operación no válida' };
        }

        // Redondear el resultado a 4 decimales si es necesario
        if (resultado % 1 !== 0) {
            resultado = Math.round(resultado * 10000) / 10000;
        }

        return { error: false, resultado: resultado };
    }

    // Función para mostrar el resultado
    function mostrarResultado(valor, esError = false) {
        resultContainer.classList.remove('show');
        
        setTimeout(() => {
            if (esError) {
                resultValue.innerHTML = `<span class="error-message">${valor}</span>`;
            } else {
                resultValue.textContent = valor;
            }
            resultContainer.classList.add('show');
        }, 100);
    }

    // Función para limpiar el formulario
    function limpiarFormulario() {
        num1Input.value = '';
        num2Input.value = '';
        resultContainer.classList.remove('show');
        num1Input.focus();
    }

    // Event Listener para el formulario (submit)
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenir el envío del formulario

        // Obtener valores de los inputs
        const num1 = parseFloat(num1Input.value);
        const num2 = parseFloat(num2Input.value);

        // Validar que los valores sean números válidos
        if (isNaN(num1) || isNaN(num2)) {
            mostrarResultado('Por favor ingrese números válidos', true);
            return;
        }

        // Realizar el cálculo
        const resultado = calcular(num1, num2, operation);

        // Mostrar el resultado o error
        if (resultado.error) {
            mostrarResultado(resultado.mensaje, true);
        } else {
            mostrarResultado(resultado.resultado);
        }
    });

    // Event Listener para el botón limpiar
    btnClear.addEventListener('click', limpiarFormulario);

    // Event Listener para permitir Enter en los inputs
    num1Input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            num2Input.focus();
        }
    });

    num2Input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    });

    // Enfocar automáticamente el primer input al cargar la página
    num1Input.focus();

    // Agregar efecto de animación a los inputs cuando se enfocan
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Agregar efecto de sonido visual al hacer click en los botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });

        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Mensaje de consola para desarrolladores
    console.log(`%c🧮 Calculadora Web Interactiva`, 'font-size: 20px; color: #667eea; font-weight: bold;');
    console.log(`%cOperación actual: ${operation}`, 'font-size: 14px; color: #764ba2;');
    console.log('%cDesarrollada con HTML5, CSS3 y JavaScript ES6', 'font-size: 12px; color: #666;');
});