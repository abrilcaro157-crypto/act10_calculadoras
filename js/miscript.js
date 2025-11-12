function convertidor() {
    //son los valores de cada moneda ejemplo: 1 peso mexicano equivale a 8031 yenes y asi con todos
    const exchangeRates = {
        'USD': {
            'USD': 1,
            'EUR': 0.86, 
            'MXN': 18.32,
            'JPY': 154.5,
            'KRW': 1461
        },
        'EUR': {
            'USD': 1.16, 
            'EUR': 1,
            'MXN': 21.2,
            'JPY': 178.5,
            'KRW': 1698  
        },
        'MXN': {
            'USD': 0.055, 
            'EUR': 0.04714, 
            'MXN': 1,
            'JPY': 8.31,
            'KRW': 80.14
        },
        'JPY': {
            'USD': 0.00648, 
            'EUR': 0.00560, 
            'MXN': 0.1186,
            'JPY': 1,
            'KRW': 9.47
        },
        'KRW': {
            'USD': 0.000685, 
            'EUR': 0.000591,
            'MXN': 0.01248,
            'JPY': 0.1055,
            'KRW': 1
        }
    };

    // Esto "toma"/obtiene los valores del index
    const amount = parseFloat(document.getElementById('monto').value);
    const fromCurrency = document.getElementById('de').value;
    const toCurrency = document.getElementById('a').value;
    const resultElement = document.getElementById('res');

    // Esto realiza la conversión de las divisas
    const rate = exchangeRates[fromCurrency][toCurrency];
    if (rate) {
        const convertedAmount = amount * rate;
        resultElement.textContent = `${convertedAmount.toFixed(2)} ${toCurrency}`;
    } else {
        resultElement.textContent = "Tipo de cambio no disponible para esta combinación.";
    }
}


//IMC
var calcular;
var peso;
var altura;
var resultado;
var mensaje;
var imgCategoria;

// Función que se ejecuta cuando la página carga completamente
document.addEventListener('DOMContentLoaded', function() {
    // Asignamos los elementos del DOM a nuestras variables
    calcular = document.getElementById('calculateBtn');
    peso = document.getElementById('peso');
    altura = document.getElementById('altura');
    resultado = document.getElementById('resultado');
    mensaje = document.getElementById('mensaje');
    imgCategoria = document.getElementById('categoria');

    // Añadimos un "escuchador de eventos" al botón
    calcular.addEventListener('click', function() {
        calcularIMC();
    });
});

// Esta es la función principal que hace todo el trabajo
function calcularIMC() {
    // Obtiene los valores que se han escrito
    var peso = parseFloat(peso.value);
    var alturaCm = parseFloat(altura.value);
    
    // Convierte centimetros a metros
    var alturaM = alturaCm / 100;

    // Fórmula sacada de Google para el IMC
    var imc = peso / (alturaM * alturaM);

    // Variables para guardar el texto y la imagen
    var categoriaT;
    var rutaImagen;

    // Si no es uno es otros (if/ else if)
    if (imc < 18.5) {
        categoriaT = "Bajo peso, consulta con un médico especialsta";
        rutaImagen = "images/bajo.jpg"; 
    } else if (imc >= 18.5 && imc < 25) {
        categoriaT = "Normal, ¡Felicidades tu IMC es ideal sigue así!";
        rutaImagen = "./images/normal.jpg"; 
    } else if (imc >= 25 && imc < 30) {
        categoriaT = "Sobrepeso";
        rutaImagen = "./images/alto.jpg"; 
    } else { // Si no es ninguno de los anteriores, es obesidad (else)
        categoriaT = "Obesidad";
        rutaImagen = "./images/obesidadex.jpg"; 
    }

    // toFixed(2) es para que solo salgan 2 decimales
    resultado.textContent = "Tu IMC es: " + imc.toFixed(2);
    mensaje.textContent = "Categoría: " + categoriaT;
    
    // Mostramos la imagen
    imgCategoria.src = rutaImagen;
    imgCategoria.alt = "Imagen de " + categoriaT;
    imgCategoria.style.display = 'block'; // Aseguramos que la imagen se vea
}
