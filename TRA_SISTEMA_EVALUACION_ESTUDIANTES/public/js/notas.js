function mostrarResultados(promedio, estado) {

    document.getElementById('total_aprobados').textContent = contador_aprobados;
    document.getElementById('total_supletorio').textContent = contador_supletorio;
    document.getElementById('total_reprobados').textContent = contador_reprobados;
    document.getElementById('promedio_curso').textContent = promedio.toFixed(2);
    document.getElementById('estado_curso').textContent = estado;

    console.log('Aprobados:', contador_aprobados);
    console.log('Supletorio:', contador_supletorio);
    console.log('Reprobados:', contador_reprobados);
    console.log('Promedio:', promedio.toFixed(2));
    console.log('Estado:', estado);
}

var notas = [8, 4, 10, 6, 3, 9, 5, 7, 2];


var contador_aprobados = 0;
var contador_supletorio = 0;
var contador_reprobados = 0;


var suma_notas = 0;
var btn_calcular = document.getElementById('btn_calcular');

mostrarNotas();

btn_calcular.addEventListener('click', function (evento) {
    calcularClasificacion();
});


function mostrarNotas() {
    var mostrar_notas = document.getElementById('mostrar_notas');
    mostrar_notas.textContent = notas.join(', ');
}

function calcularClasificacion() {

    contador_aprobados = 0;
    contador_supletorio = 0;
    contador_reprobados = 0;
    suma_notas = 0;

    notas.forEach(function (nota) {
         suma_notas += nota;

        if (nota >= 7 && nota <= 10) {
            contador_aprobados++;
        } else if (nota >= 5 && nota <= 6) {
            contador_supletorio++;
        } else {
            contador_reprobados++;
        }
    });

    var promedio = suma_notas / notas.length;


    var estado = '';
    var card_estado = document.getElementById('card_estado');
    var estado_curso = document.getElementById('estado_curso');

    card_estado.classList.remove('border-success', 'border-danger');
    estado_curso.classList.remove('text-success', 'text-danger');

    if (promedio >= 7) {
        estado = 'APROBADO';
        card_estado.classList.add('border-success');
        estado_curso.classList.add('text-success');
    } else {
        estado = 'EN RIESGO';
        card_estado.classList.add('border-danger');
        estado_curso.classList.add('text-danger');
    }

    mostrarResultados(promedio, estado);
}

