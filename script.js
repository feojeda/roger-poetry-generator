// Base de datos de versos poéticos organizados por categorías
const poemVerses = {
    matematica: [
        "Tu sonrisa es la solución a mi ecuación diferencial",
        "El límite de mi amor cuando x tiende a ti es infinito",
        "Eres la variable que faltaba en mi función cuadrática",
        "Nuestro amor es como π: irracional pero constante",
        "Derivo felicidad cada vez que te integro en mis pensamientos",
        "Eres el teorema que demuestra que 1+1 puede ser 3",
        "Mi corazón late en frecuencia sinusoidal cuando te veo",
        "Eres la asíntota a la que mi alma siempre tiende",
        "Nuestro encuentro fue un punto de inflexión en mi vida",
        "Tu mirada resuelve sistemas de ecuaciones complejas"
    ],
    
    vecindad: [
        "Solo una pared nos separa, pero qué pared tan elástica",
        "En el ascensor, el tiempo se dilata como en relatividad",
        "Tu WiFi llega más fuerte que las señales de mi corazón",
        "Compartimos muro medianero y latidos acelerados",
        "El sonido de tus pasos es mi playlist favorita",
        "Nuestros balcones son puentes de miradas robadas",
        "El timbre de tu puerta suena como una sinfonía",
        "El repartidor siempre confunde nuestros paquetes (y nuestros suspiros)",
        "La lavandería compartida huele a tu perfume y a esperanza",
        "El pasillo es nuestro corredor de emociones no declaradas"
    ],
    
    romance: [
        "Tus ojos son integrales definidas de pasión",
        "Cada latido es una serie convergente hacia ti",
        "Tu risa es la derivada positiva de mi felicidad",
        "Eres la constante en mi caótica ecuación vital",
        "Nuestro amor es una función continua y creciente",
        "Tu nombre es la variable independiente de mis sueños",
        "Eres el valor absoluto de todo lo bueno en mi vida",
        "Nuestra historia es una sucesión de momentos perfectos",
        "Tu tacto resuelve ecuaciones que ni Euler pudo",
        "Eres la hipotenusa del triángulo rectángulo de mi corazón"
    ],
    
    reggaeton: [
        "Perreo matemático: derivando caderas, integrando miradas",
        "Tu flow es más complejo que una ecuación de tercer grado",
        "Bailamos al ritmo de la tangente de 45 grados",
        "El dembow de tu corazón resuena en mi función cardiaca",
        "Esa curva tiene más pendiente que tu cadera al bailar",
        "Tu reggaeton favorito tiene BPM igual a mi pulso",
        "Movimientos que desafían las leyes de la física",
        "El beat drop es como un límite que tiende al infinito",
        "Nuestro baile es una función periódica sin fase",
        "Tu voz auto-tuneada es mi transformada de Fourier favorita"
    ],
    
    situacion: [
        "19 años y ya resuelves ecuaciones de segundo grado en mi corazón",
        "La diferencia de edad es solo un número, como π o e",
        "Eres menor que yo pero mayor en sabiduría del corazón",
        "Tu juventud es la variable que rejuvenece mi ecuación vital",
        "19 primaveras y ya dominas el álgebra de las miradas",
        "Eres el teorema más joven que he tenido que demostrar",
        "Tu edad es un número primo que divide exactamente mi atención",
        "19 años: la edad perfecta para despejar incógnitas amorosas",
        "Eres la función más joven con dominio en mi corazón",
        "19 abriles y ya integras perfectamente en mi vida"
    ]
};

// Frases de inspiración
const inspirationPhrases = [
    "El amor es como una integral definida: tiene límites pero área infinita.",
    "En matemáticas, 1+1=2. En el amor, 1+1=∞.",
    "La derivada del respeto es siempre positiva en una relación sana.",
    "El corazón late en frecuencia sinusoidal: sube, baja, pero nunca se detiene.",
    "La belleza de una ecuación está en su simplicidad, como un buen poema.",
    "Los problemas matemáticos tienen solución. Los del corazón, a veces no.",
    "El amor verdadero es como π: natural, irracional y muy importante.",
    "Una mirada puede decir más que mil ecuaciones diferenciales.",
    "El tiempo es la variable independiente más valiosa que tenemos.",
    "La felicidad es la integral de pequeños momentos positivos."
];

// Variables de estado
let poemCounter = 0;
let lastGeneratedTime = null;
let currentPoem = [];

// Elementos del DOM
const poemDisplay = document.getElementById('poem-display');
const poemCounterElement = document.getElementById('poem-counter');
const lastGeneratedElement = document.getElementById('last-generated');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const saveBtn = document.getElementById('save-btn');
const inspirationText = document.getElementById('inspiration-text');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Inicialización
function init() {
    // Cargar contador desde localStorage
    const savedCounter = localStorage.getItem('rogerPoemCounter');
    if (savedCounter) {
        poemCounter = parseInt(savedCounter);
        poemCounterElement.textContent = poemCounter;
    }
    
    // Cargar última generación
    const lastTime = localStorage.getItem('rogerLastGenerated');
    if (lastTime) {
        lastGeneratedTime = new Date(lastTime);
        updateLastGeneratedDisplay();
    }
    
    // Establecer frase de inspiración aleatoria
    setRandomInspiration();
    
    // Configurar event listeners
    generateBtn.addEventListener('click', generateNewPoem);
    copyBtn.addEventListener('click', copyPoemToClipboard);
    shareBtn.addEventListener('click', sharePoem);
    saveBtn.addEventListener('click', savePoem);
    
    // Generar un poema inicial después de 2 segundos
    setTimeout(() => {
        if (poemCounter === 0) {
            generateNewPoem();
        }
    }, 2000);
}

// Generar un nuevo poema
function generateNewPoem() {
    // Limpiar el display
    poemDisplay.innerHTML = '';
    poemDisplay.classList.add('new-poem');
    
    // Crear contenedor para el poema
    const poemContainer = document.createElement('div');
    poemContainer.className = 'generated-poem';
    
    // Generar 4-6 versos aleatorios
    const verseCount = Math.floor(Math.random() * 3) + 4; // 4-6 versos
    currentPoem = [];
    
    for (let i = 0; i < verseCount; i++) {
        // Seleccionar categoría aleatoria
        const categories = Object.keys(poemVerses);
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        
        // Seleccionar verso aleatorio de esa categoría
        const verses = poemVerses[randomCategory];
        const randomVerse = verses[Math.floor(Math.random() * verses.length)];
        
        // Crear elemento de verso
        const verseElement = document.createElement('p');
        verseElement.className = `poem-verse ${randomCategory}`;
        verseElement.textContent = randomVerse;
        
        // Añadir animación escalonada
        verseElement.style.animationDelay = `${i * 0.2}s`;
        
        // Añadir al contenedor
        poemContainer.appendChild(verseElement);
        currentPoem.push(randomVerse);
    }
    
    // Añadir ecuación matemática al final
    const equations = [
        "∫<sub>corazón</sub> d(amor) = ∞",
        "lim<sub>x→tú</sub> f(cariño) = ∞",
        "∇ · ❤️ = ρ<sub>pasiones</sub>",
        "e<sup>iπ</sup> + 1 = 0 (como mi vida antes de ti)",
        "∂❤️/∂t = k∇²❤️ (ecuación del calor amoroso)",
        "F = G(m₁m₂)/r² (ley de gravitación universal del amor)",
        "ψ(x,t) = A·e<sup>i(kx-ωt)</sup> (función de onda de nuestro encuentro)",
        "E = mc² + ❤️ (energía total con componente amorosa)"
    ];
    
    const randomEquation = equations[Math.floor(Math.random() * equations.length)];
    const equationElement = document.createElement('div');
    equationElement.className = 'equation';
    equationElement.innerHTML = randomEquation;
    poemContainer.appendChild(equationElement);
    
    // Añadir firma
    const signature = document.createElement('p');
    signature.className = 'poem-signature';
    signature.textContent = "— Para Roger, con amor matemático";
    poemContainer.appendChild(signature);
    
    // Añadir al display
    poemDisplay.appendChild(poemContainer);
    
    // Actualizar contador
    poemCounter++;
    poemCounterElement.textContent = poemCounter;
    localStorage.setItem('rogerPoemCounter', poemCounter.toString());
    
    // Actualizar última generación
    lastGeneratedTime = new Date();
    localStorage.setItem('rogerLastGenerated', lastGeneratedTime.toISOString());
    updateLastGeneratedDisplay();
    
    // Cambiar frase de inspiración
    setRandomInspiration();
    
    // Remover clase de animación después de un tiempo
    setTimeout(() => {
        poemDisplay.classList.remove('new-poem');
    }, 500);
    
    // Mostrar notificación
    showNotification('¡Nuevo poema generado!');
}

// Actualizar display de última generación
function updateLastGeneratedDisplay() {
    if (!lastGeneratedTime) return;
    
    const now = new Date();
    const diffMs = now - lastGeneratedTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) {
        lastGeneratedElement.textContent = 'Hace unos segundos';
    } else if (diffMins === 1) {
        lastGeneratedElement.textContent = 'Hace 1 minuto';
    } else if (diffMins < 60) {
        lastGeneratedElement.textContent = `Hace ${diffMins} minutos`;
    } else {
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours === 1) {
            lastGeneratedElement.textContent = 'Hace 1 hora';
        } else if (diffHours < 24) {
            lastGeneratedElement.textContent = `Hace ${diffHours} horas`;
        } else {
            const diffDays = Math.floor(diffHours / 24);
            lastGeneratedElement.textContent = `Hace ${diffDays} días`;
        }
    }
}

// Establecer frase de inspiración aleatoria
function setRandomInspiration() {
    const randomIndex = Math.floor(Math.random() * inspirationPhrases.length);
    inspirationText.textContent = inspirationPhrases[randomIndex];
}

// Copiar poema al portapapeles
function copyPoemToClipboard() {
    if (currentPoem.length === 0) {
        showNotification('Primero genera un poema para copiar', 'error');
        return;
    }
    
    const poemText = currentPoem.join('\n') + '\n\n— Generado en Poesía Vecinal Matemática';
    
    navigator.clipboard.writeText(poemText)
        .then(() => {
            showNotification('¡Poema copiado al portapapeles!');
        })
        .catch(err => {
            console.error('Error al copiar: ', err);
            showNotification('Error al copiar. Intenta manualmente.', 'error');
            
            // Fallback para navegadores antiguos
            const textArea = document.createElement('textarea');
            textArea.value = poemText;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('¡Poema copiado (método alternativo)!');
        });
}

// Compartir poema
function sharePoem() {
    if (currentPoem.length === 0) {
        showNotification('Primero genera un poema para compartir', 'error');
        return;
    }
    
    const poemText = currentPoem.join('\n') + '\n\n— Generado en Poesía Vecinal Matemática';
    const shareUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: 'Poesía Vecinal Matemática para Roger',
            text: poemText,
            url: shareUrl
        })
        .then(() => showNotification('¡Poema compartido!'))
        .catch(err => {
            if (err.name !== 'AbortError') {
                console.error('Error al compartir:', err);
                showNotification('Error al compartir', 'error');
            }
        });
    } else {
        // Fallback: copiar al portapapeles
        copyPoemToClipboard();
    }
}

// Guardar poema (simulado)
function savePoem() {
    if (currentPoem.length === 0) {
        showNotification('Primero genera un poema para guardar', 'error');
        return;
    }
    
    // En una implementación real, aquí se enviaría a un servidor
    // Por ahora, simulamos con localStorage
    const savedPoems = JSON.parse(localStorage.getItem('rogerSavedPoems') || '[]');
    savedPoems.push({
        poem: currentPoem,
        timestamp: new Date().toISOString(),
        counter: poemCounter
    });
    
    localStorage.setItem('rogerSavedPoems', JSON.stringify(savedPoems));
    showNotification(`Poema guardado (${savedPoems.length} en total)`);
}

// Mostrar notificación
function showNotification(message, type = 'success') {
    notificationText.textContent = message;
    
    // Cambiar color según tipo
    if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ff7675, #d63031)';
    } else {
        notification.style.background = 'linear-gradient(135deg, var(--secondary-color), var(--math-color))';
    }
    
    notification.classList.add('show');
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Actualizar el tiempo de última generación cada minuto
setInterval(updateLastGeneratedDisplay, 60000);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);

// Efecto especial para el botón de generar
generateBtn.addEventListener('mousedown', function() {
    this.style.transform = 'scale(0.95)';
});

generateBtn.addEventListener('mouseup', function() {
    this.style.transform = '';
});

generateBtn.addEventListener('mouseleave', function() {
    this.style.transform = '';
});

// Efecto de partículas al generar (simulado con CSS)
function createParticles() {
    const particles = document.createElement('div');
    particles.className = 'particles';
    particles.style.position = 'absolute';
    particles.style.top = '0';
    particles.style.left = '0';
    particles.style.width = '100%';
    particles.style.height = '100%';
    particles.style.pointerEvents = 'none';
    particles.style.zIndex = '1';
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.background = getRandomColor();
        particle.style.borderRadius = '50%';
        particle.style.top = '50%';
        particle.style.left = '50%';
        particle.style.transform = 'translate(-50%, -50%)';
        
        // Animación
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 100;
        const duration = 0.5 + Math.random() * 0.5;
        
        particle.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { 
                transform: `translate(${Math.cos(angle) * distance - 50}%, ${Math.sin(angle) * distance - 50}%) scale(1)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.2, 0, 0.8, 1)'
        });
        
        particles.appendChild(particle);
    }
    
    poemDisplay.appendChild(particles);
    
    // Remover después de la animación
    setTimeout(() => {
        if (particles.parentNode) {
            particles.parentNode.removeChild(particles);
        }
    }, 1000);
}

function getRandomColor() {
    const colors = [
        '#ff6b8b', '#4ecdc4', '#45b7d1', '#ff8e8e', 
        '#96ceb4', '#feca57', '#a29bfe', '#fd79a8'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Añadir efecto de partículas al generar
generateBtn.addEventListener('click', function() {
    setTimeout(createParticles, 100);
});