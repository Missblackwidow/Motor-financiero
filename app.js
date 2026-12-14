//Historial en comun para los tres formularios
//Se vacía al recargar la página
const historial = [];


//------------FORMULARIO DE INTERES SIMPLE---------------

// Recibe el capital en euros, la tasa anual en porcentaje y el plazo en años.
// Devuelve el capital final con interés simple, en euros.


//Seleccionamos el formulario del html
const form_simple = document.querySelector("#form-simple");
form_simple.addEventListener("submit", function (evento) {
   //Evitamos el envio normal del formulario
   //para poder procesarlo en el navegador
    evento.preventDefault();

    const campoCapital = document.querySelector("#capital-simple");
    const capitalTexto = campoCapital.value;
    const capital = Number(capitalTexto.replace(",", "."));

    const campoInteres = document.querySelector("#interes-simple");
    const interesTexto = campoInteres.value;
    const interes = Number(interesTexto.replace(",", "."));

    const campoAnios = document.querySelector("#anios-simple");
    const aniosTexto = campoAnios.value;
    const anios = Number(aniosTexto.replace(",", "."));

    const resultado = document.querySelector("#resultado-simple");

    //COMPROBACIONES DEL FORMULARIO DE INTERES SIMPLE

    //Comprobacion de relleno
    //Nos aseguramos de que el campo tenga contenido
    //antes de aceptar los valores convertidos
    if (capitalTexto.trim() === "" || interesTexto.trim() === "" || aniosTexto.trim() === "") {
        resultado.textContent = "Rellena los campos del formulario";
        return;
    }

    //comprobacion de valor

    //Evitamos mostrar o guardar resultados como NaN o Infinity
    if (!Number.isFinite(capital) || !Number.isFinite(interes) || !Number.isFinite(anios)) {
        resultado.textContent = "Introduce valores numéricos válidos";
        return;
    }
    if(capital <= 0 || interes < 0 || anios <=0){
        resultado.textContent ="El valor introducido debe ser mayor que cero. El interés si puede ser cero o mayor.";
        return;
    }


    const total = calcularInteresSimple(capital, interes, anios);

    // Validamos que el resultado del total sea un número válido
    if (!Number.isFinite(total)) {
        resultado.textContent = "No se puede calcular un resultado válido con esos valores.";
        return;
    }

    //Creamos el objeto donde vamos a guardar nuestras variables con los valores
    const operacion = {
        capital: capital,
        interes: interes,
        anios: anios,
        total: total,
        tipo: "Interés simple"
    };

    //Metemos al final del array cada operacion con un push
    historial.push(operacion);
    //Mostramos historial por navegador
    mostrarHistorial();
    //mostramos historial por consola
    console.table(historial);

    //Mostramos el resultado en el navegador
    resultado.textContent = `Total final: ${total.toFixed(2)} €`;
});

// ------------- FORMULARIO DE INTERÉS COMPUESTO--------------------

// Recibe el capital en euros, la tasa anual en porcentaje, el plazo en años
// y el número de capitalizaciones al año. Devuelve el capital final en euros.

const form_compuesto = document.querySelector("#form-compuesto");
form_compuesto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const campoCapital = document.querySelector("#capital-compuesto");
    const textoCapital = campoCapital.value;
    const capital = Number(textoCapital.replace(",", "."));

    const campoInteres = document.querySelector("#interes-compuesto");
    const textoInteres = campoInteres.value;
    const interes = Number(textoInteres.replace(",", "."));

    const campoAnios = document.querySelector("#anios-compuesto");
    const textoAnios = campoAnios.value;
    const anios = Number(textoAnios.replace(",", "."));

    const campoCapitalizacion = document.querySelector("#capitalizacion");
    const textoCapitalizacion = campoCapitalizacion.value;

    //le asignamos 12 por defecto, pero el cliente lo puede cambiar
    let capitalizacion = 12;
    if (textoCapitalizacion.trim() !== "") {
        capitalizacion = Number(textoCapitalizacion.replace(",", "."));
    }

    const resultado = document.querySelector("#resultado-compuesto");

    // COMPROBACIONES FORMULARIO INTERES COMPUESTO

    //-----Comprobacion de relleno----

    if (textoCapital.trim() === "" || textoInteres.trim() === "" || textoAnios.trim() === "") {
        resultado.textContent = "Rellena los campos del formulario";
        return;
    }


    //----Comprobacion de valor--------

    if (!Number.isFinite(capital) || !Number.isFinite(interes) || !Number.isFinite(anios)) {
        resultado.textContent = "Introduce valores numéricos válidos";
        return;
    }
    if (!Number.isInteger(capitalizacion) || capitalizacion <= 0) {
        resultado.textContent = "Introduce un número entero de capitalizaciones mayor que cero";
        return;
    }
    if(capital <= 0 || interes < 0 || anios <= 0){
        resultado.textContent ="El capital y los años deben ser mayores que cero. El interés puede ser cero o positivo.";
        return;
    }

    const total = calcularInteresCompuesto(capital, interes, anios, capitalizacion);

    if (!Number.isFinite(total)) {
        resultado.textContent = "No se puede calcular un resultado válido con esos valores.";
        return;
    }

    //creamos el objeto donde vamos a guardar nuestras variables con los valores
    const operacion = {
        capital: capital,
        interes: interes,
        anios: anios,
        capitalizacion: capitalizacion,
        total: total,
        tipo: "Interés compuesto"
    };

    //Metemos al final del array cada operacion
    historial.push(operacion);
    //Mostramos en el navegador el historial
    mostrarHistorial();


    //Resultado en navegador
    resultado.textContent = `Total final: ${total.toFixed(2)} €`;

});


// ------------- FORMULARIO DE PRÉSTAMO PERSONAL--------------------

// Recibe el capital en euros, la tasa anual en porcentaje y el plazo en años.
// Devuelve la cuota mensual fija en euros. Al 0 %, reparte el capital entre los meses.

const form_prestamo = document.querySelector("#form-prestamo");
form_prestamo.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const campoCapital = document.querySelector("#capital-prestamo");
    const textoCapital = campoCapital.value;
    const capital = Number(textoCapital.replace(",", "."));

    const campoInteres = document.querySelector("#interes-prestamo");
    const textoInteres = campoInteres.value;
    const interes = Number(textoInteres.replace(",", "."));

    const campoMeses = document.querySelector("#meses-prestamo");
    const textoMeses = campoMeses.value;
    const meses = Number(textoMeses);

    const resultado = document.querySelector("#resultado-prestamo");

    //COMPROBACIONES DEL FORMULARIO DE PRÉSTAMO PERSONAL

    //Comprobacion de relleno
    if (textoCapital.trim() === "" || textoInteres.trim() === "" || textoMeses.trim() === "") {
        resultado.textContent = "Rellena los campos del formulario";
        return;
    }
    //comprobacion de valor
    if (!Number.isFinite(capital) || !Number.isFinite(interes) || !Number.isFinite(meses)) {
        resultado.textContent = "Introduce valores numéricos válidos";
        return;
    }
    if(!Number.isInteger(meses) || meses <1 ){
        resultado.textContent ="El plazo debe ser un número entero de meses, con un mínimo de 1.";
        return;
    }

    // Nos aseguramos de que los valores no sean menoro igual que cero,
    //Menos en el caso del interes.
    //Esto es necesario porque la comprobación anterior solo comprueba si los valores son números, independientemente de si son
    //negativos o positivos
    if (capital <= 0 || interes < 0) {
        resultado.textContent = "El capital debe ser mayor que cero. El interés puede ser cero o positivo.";
        return;
    }

    const total = calcularCuotaPrestamo(capital, interes, meses);

    if (!Number.isFinite(total)) {
        resultado.textContent = "No se puede calcular un resultado válido con esos valores.";
        return;
    }

    const operacion = {
        capital: capital,
        interes: interes,
        meses: meses,
        total: total,
        tipo: "Préstamo personal"
    };

    historial.push(operacion);

    mostrarHistorial();

    //Resultado en navegador
    resultado.textContent = `Cuota mensual: ${total.toFixed(2)} €/mes`;


});


// -------------FUNCIONES !!---------------


function mostrarHistorial() {
    const lista = document.querySelector("#historial");
    //Vaciamos la lista antes de reconstruirla
    //para evitar filas duplicadas
    lista.textContent = "";

    historial.forEach(function (operacionGuardada) {
        const entrada = document.createElement("li");
        const importe = operacionGuardada.total.toFixed(2);

        switch(operacionGuardada.tipo){
            case "Préstamo personal":
                entrada.textContent = `${operacionGuardada.tipo} · Cuota mensual: ${importe} €/mes`;
                break;
            case "Interés simple":
            case "Interés compuesto":
                entrada.textContent = `${operacionGuardada.tipo} · Total final: ${importe} €`;
                break;
        };

        //Cogemos nuestra lista(el historial) y le "metemos" la entrada (append), que tiene cada resultado que obtenemos
        //Sería como hacer un:
        //<ul>
        //  <li>
        lista.append(entrada);
    });
}
//Funcion para calcular el interes simple
function calcularInteresSimple(capital, interes, anios) {
    const interesGanado = capital * (interes / 100) * anios;
    return capital + interesGanado;
}
//Funcion para calcular el interes compuesto
function calcularInteresCompuesto(capital, interes, anios, capitalizacion = 12) {
    const tasaPorPeriodo = (interes / 100) / capitalizacion;
    const periodos = anios * capitalizacion;

    return capital * (1 + tasaPorPeriodo) ** periodos;
}
//Funcion para calcular a cuota del prestamo personal
function calcularCuotaPrestamo(capital, interes, meses) {
    const interesMensual = interes / 100 / 12;

    if (interesMensual === 0) {
        return capital / meses;
    }

    return capital * interesMensual / (1 - (1 + interesMensual) ** (-meses));
}