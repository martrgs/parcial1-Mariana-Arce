let contador = 0;

function solicitarServicio() {

    contador++
    alert("Servicios solicitados:" + contador);

}

function registrar() {

    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let edad = document.getElementById("edad").value;
    let ciudad = document.getElementById("ciudad").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;

    let regexNombre = /[a-z]/
    let regexApellidos = /[a-z]/
    let regexEdad = /[0-9]/
    let regexCiudad = /[a-z]/
    let regexTelefono = /[0-9]/
    let regexCorreo = /@/


    if (nombre == "" || apellidos == "" || edad == "" || ciudad == "" || telefono == "" || correo == "") {
        alert("Campo obligatorio");
    }

    if (regexNombre.test != nombre) {
        alert("Nombre inválido");
    }

    if (regexApellidos.test != apellidos) {
        alert("Apellidos inválidos");
    }

    if (regexEdad.test != edad) {
        alert("Edad inválida");
    }

    if (regexCiudad.test != ciudad) {
        alert("Ciudad inválida");
    }

    if (regexTelefono.test != telefono) {
        alert("Telefono inválido");
    }

    if (regexCorreo.test != correo) {
        alert("Correo inválido");
    }

    alert(
        "Nombre: " + nombre + " Apellidos: " + apellidos +
        ", Edad:" + edad + ", Ciudad:" + ciudad +
        ", Telefono:" + telefono + ", Correo:" + correo + "Tipo de servicio:" + servicio);
}

cambiar(){
     document.getElementById("modoBtn");
    if (!oscuro) {
        document.body.classList.toggle("dark");
    } else {
        document.body.classList.toggle("white");
    }

}







