let ptsShiro = 0, ptsAo = 0, tiempo, intervalo, corriendo = false;

function sumar(q, v) {
    if (q === 'shiro') { 
        ptsShiro += v; document.getElementById('pts-shiro').innerText = ptsShiro; 
    } else { 
        ptsAo += v; document.getElementById('pts-ao').innerText = ptsAo; 
    }
}

function falta(quien, nivel) {
    if (nivel === 2) { 
        quien === 'shiro' ? sumar('ao', 1) : sumar('shiro', 1);
        alert("Hansoku-2: +1 para oponente");
    } else if (nivel === 3) {
        quien === 'shiro' ? sumar('ao', 2) : sumar('shiro', 2);
        alert("Hansoku-3: +2 para oponente");
    }
}

// ARREGLO DEL BOTÓN IPPON
function finalizar(ganador) {
    clearInterval(intervalo);
    const pantalla = document.getElementById('anuncio-ganador');
    const texto = document.getElementById('texto-ganador');
    pantalla.classList.remove('oculto');
    texto.innerText = "¡GANADOR " + (ganador === 'shiro' ? 'BLANCO' : 'AZUL') + " POR IPPON!";
}

function toggleTimer() {
    if (!corriendo) {
        if (!tiempo) tiempo = parseInt(document.getElementById('min-input').value) * 60;
        corriendo = true;
        document.getElementById('btn-play').innerText = "PAUSAR";
        intervalo = setInterval(() => {
            tiempo--;
            let m = Math.floor(tiempo / 60), s = tiempo % 60;
            document.getElementById('display-reloj').innerText = m.toString().padStart(2,'0') + ":" + s.toString().padStart(2,'0');
            if (tiempo <= 0) { clearInterval(intervalo); alert("FIN DE PELEA"); }
        }, 1000);
    } else {
        clearInterval(intervalo); corriendo = false;
        document.getElementById('btn-play').innerText = "CONTINUAR";
    }
}

function resetTimer() {
    clearInterval(intervalo); tiempo = null; corriendo = false;
    document.getElementById('display-reloj').innerText = "03:00";
    document.getElementById('btn-play').innerText = "INICIAR";
}