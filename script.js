function validarNombre(){
    let nombre = document.getElementById("nombre").value;
    if(nombre.length < 3){
        document.getElementById("errorNombre").innerHTML =
        "Ingrese al menos 3 caracteres";
        return false;
    }
    for(let i = 0; i < nombre.length; i++){
        let letra = nombre[i];
        if(!isNaN(letra) && letra != " "){
            document.getElementById("errorNombre").innerHTML =
            "Solo se permiten letras";
            return false;
        }
    }
    document.getElementById("errorNombre").innerHTML = "";
    return true;
}

function validarDni(){
    let dni = document.getElementById("dni").value;
    if(isNaN(dni)){
        document.getElementById("errorDni").innerHTML =
        "El DNI debe contener solo números";
        return false;
    }
    if(dni.length != 8){
        document.getElementById("errorDni").innerHTML =
        "El DNI debe tener 8 dígitos";
        return false;
    }
    document.getElementById("errorDni").innerHTML = "";
    return true;
}

function validarFecha(){
    let fecha = document.getElementById("fecha").value;
    if(fecha == ""){
        document.getElementById("errorFecha").innerHTML =
        "Ingrese la fecha de nacimiento";
        return false;
    }
    let fechaNacimiento = new Date(fecha);
    let hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();

    if(edad < 18){
        document.getElementById("errorFecha").innerHTML =
        "Debe ser mayor de 18 años";
        return false;
    }
    document.getElementById("errorFecha").innerHTML = "";
    return true;
}

function validar(){
    let nombreOk = validarNombre();
    let dniOk = validarDni();
    let fechaOk = validarFecha();

    if(nombreOk && dniOk && fechaOk){
        document.getElementById("mensajeFinal").innerHTML =
        "Formulario enviado correctamente";

        document.getElementById("mensajeFinal").className = "exito mt-3";
        document.getElementById("respuestas").innerHTML = "";
        document.getElementById("preguntas").classList.remove("d-none");
    }
}

function hacerPreguntas(){
    let respuesta1 = prompt("¿Cuál es tu nacionalidad?");
    let respuesta2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    let respuesta3 = prompt("¿Por qué elegiste esta carrera?");

    if(respuesta1 == null){
        respuesta1 = "No respondió esta pregunta";
    }
    if(respuesta2 == null){
        respuesta2 = "No respondió esta pregunta";
    }
    if(respuesta3 == null){
        respuesta3 = "No respondió esta pregunta";
    }
    document.getElementById("respuestas").innerHTML =
    "<p>Pregunta 1: " + respuesta1 + "</p>" +
    "<p>Pregunta 2: " + respuesta2 + "</p>" +
    "<p>Pregunta 3: " + respuesta3 + "</p>";
}