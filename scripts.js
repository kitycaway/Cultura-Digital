
function mostrar(id){  // Funcion para mostrar las secciones al hacer click en el menu

    let secciones = document.querySelectorAll(".seccion");  // Selecciona todas las secciones

    secciones.forEach(function(seccion){  // Muestra la seccion que se le dio click y oculta las demas
        seccion.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa"); // Agrega la clase "activa" a la seccion que se le dio click

       document.body.className = "";

    if(id === "ARTE TRADICIONAL"){
        document.body.classList.add("cuphead");

}
}
