/* VARIABLES GLOBALES  */
let USUARIOS  = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};

let usuarioActual = null;
let peliculasGlobales = [];
let peliculaEnEdicion = null;



/* inicializacion de app */

document.addEventListener("DOMContentLoaded", ()=>{
    inicializarApp();
    eventos();
});

function inicializarApp(){
    //verificacion de usuarios registrados en localStorage
    cargarUsuariosRegistrados();


    // verfificar si hay un usuario logeado

    let userLogged = localStorage.getItem('usuarioLogueado');
    if (userLogged){
        usuarioActual = JSON.parse(userLogged);
        mostrarDashboar();
    }

    //cargar datos de peliculas de ejemplo
    if (!localStorage.getItem('peliculas')) {
        cargarpeliculasEjemplo();
    }
    
}

// eventos del usuario 
function eventos(){
    // boton login
    document.getElementById('formLogin').addEventListener('submit', login);
    // boton salir 
    document.getElementById('btnSalir').addEventListener ('click', salir);
    //boton registro
    document.getElementById('formRegister').addEventListener ('submit', register);
    //boton guardar
    document.getElementById('btnGuardarPelicula').addEventListener('click', guardarPeliculas);
}

function cargarUsuariosRegistrados(){
    let usuariosRegistrados = JSON.parse(localStorage.getItem('usuariosRegistrados'));
    if (usuariosRegistrados) {
        Object.assign(USUARIOS, usuariosRegistrados);
    }
}

function login(e){
    e.preventDefault();
    let user = document.getElementById("inputUser").value;
    let password = document.getElementById('inputPassword').value;

    if (USUARIOS [user] && USUARIOS[user] === password){
        usuarioActual = user;
        localStorage.setItem('usuarioLogueado', JSON.stringify(user))
        mostrarDashboar();
        document.getElementById ('formLogin').reset();
    }else{
        alert('Usuario o Contrasena Equivocados ')
    }
}

function mostrarDashboar(){
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('btnEntrar').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('btnSalir').style.display = 'block';
    document.querySelector ('.userLogged').textContent = usuarioActual;

    cargarPeliculas();

}

function mostrarLogin(){
    document.getElementById('loginSection').style.display = 'flex';
    document.getElementById('btnEntrar').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('btnSalir').style.display = 'none';

}

function salir (){
    let confirmar = confirm('estas seguro de cerrar sesion?');
    if ( confirmar){
        usuarioActual = null;
        localStorage.removeItem('usuarioLogueado');
        mostrarLogin();
        document.getElementById('formlogin').reset();
    }
}

function register(e){
    e.preventDefault();
    let nombre = document.getElementById('inputNombre').value.trim();
    let email = document.getElementById('inputEmail').value.trim();
    let usuario = document.getElementById('inputUserReg').value.trim();
    let password = document.getElementById('inputPasswordReg').value.trim();
    let confirmPassword= document.getElementById('inputConfirmPassword').value.trim();

    // validaciones 
    if(nombre && email && usuario && password && confirmPassword){
        
        if(USUARIOS[usuario]){
        alert('Usuario Existente')
    }
        USUARIOS [usuario] = password //agregacion de usuarios a la variable global 
        //guardado en localStorage
        let usuariosRegistrados = JSON.parse(localStorage.getItem('usuariosRegistrados')) || {};
        usuariosRegistrados [usuario] = password;
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosRegistrados));

        //validacion
        alert('Usuario ' + usuario + ' registrado con exito');

        //limpiar el formulario 
        document.getElementById('formRegistter').reset();
        document.getElementById('login-tab').click();


    }else{
        alert('Por favor complete todos los campos');
        return;
    }

    if(password !== confirmPassword){
        alert('Las contrasenas no coinciden');
        return;
    }

}


// peliculas de ejemplo

function cargarpeliculasEjemplo(){
    let peliculasEjemplo = [
        {
            id: 1,
            titulo: 'inception',
            genero: 'Ciencia Ficcion',
            director: 'Simon Ortiz',
            ano: 2008,
            calificacion: 8.8,
            descripcion: 'Inception (titulada: Origen en España y El origen en Hispanoamérica) es una película británica/estadounidense/canadiense/japonesa de ciencia ficción escrita,',
            imagen: 'https://th.bing.com/th/id/R.6fc5a3240f09d882606e55da4a58b2dd?rik=OfT5NsH%2bmIJcBg&pid=ImgRaw&r=0',
            
        }
    ];

    localStorage.setItem('peliculas', JSON.stringify(peliculasEjemplo));
}



// =====Cargar peliculas de ejemplo
function cargarPeliculas() {
    let peliculas = localStorage.getItem('peliculas');
    peliculasGlobales = peliculas ? JSON.parse(peliculas) : [];

    renderizarGrid(peliculasGlobales);
}

//visualizacion de las peliculas 

function renderizarGrid( pelis){
    let grid = document.getElementById('gridPeliculas');
    let sinResultados = document.getElementById('sinResultados');

    if (pelis.length === 0 ) {
        grid.innerHTML = '';
        sinResultados.style.display = 'block';
        return;

    }
    
    sinResultados.style.display = 'none';
    grid.innerHTML = pelis.map (p =>

    `
        <div class = "col-md-6 col-lg-4 col-xl-3">
            <div class = "movie-card">
               <img src= "${p.imagen}" class="movie-image" onerror="this.src='https://static.vecteezy.com/system/resources/previews/016/916/479/non_2x/placeholder-icon-design-free-vector.jpg'">
               <div class = "movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class = "movie-genero">${p.genero} </span>
                    <div class= "movie-meta"> <b>${p.ano}</b> - ${p.director}</div>
                    <div class="movie-ranting"> ${p.calificacion}/10 </div>
                    <div class="movie-descripcion"> ${p.descripcion}/10 </div>
                    <div class="movie-action">
                        <button class = "btn btn-info" onclick="verDetalles(${p.id})">Ver Detalles</button>
                        <button class = "btn btn-warning" onclick="editarPelicula(${p.id})">Editar</button>
                        <button class = "btn btn-danger" onclick="eliminarPelicula(${p.id})">Eliminar</button>
                    </div>
               </div>
            </div>
        </div>


    `

    ).join("");

}

//agregar o editar peliculas 
function guardarPeliculas() {
    //obtener datos del formulario
    let titulo = document.getElementById('inputTitulo').value;
    let genero = document.getElementById('inputGenero').value;
    let director = document.getElementById('inputDirector').value;
    let ano = document.getElementById('inputAno').value;
    let calificacion = document.getElementById('inputCalificacion').value;
    let descripcion = document.getElementById('inputDescripcion').value;
    let imagen = document.getElementById('inputImagen').value;
    

    //validar si estamos editando a agreganmdo 
    if (peliculaEnEdicion) {
        
    // buscar pelicula en el array 
    let index = peliculasGlobales.findIndex((p)=> p.id === peliculaEnEdicion.id);
    //si se encontro pelicula 
    if (index !== -1) {

        peliculasGlobales[index] = {
            ...peliculasGlobales[index], //copiar info de pelicula
            titulo,genero,director,ano,calificacion,descripcion,imagen
        }
        alert('pelicula actualiza con exito')
        
    }

    }else{
        //agregando una nueva pelicula

        //creamos un objeto para guardar la pelicula nueva 
        let nuevaPelicula ={
            id: Date.now(),
            titulo, genero, director, ano, calificacion, descripcion, imagen,
            fecha: new Date()
        }
        //agregar al listado de peliculas 
        peliculasGlobales.unshift(nuevaPelicula);
        alert('pelicula creada con exito');

    }
     //agregar a localStorage
        localStorage.setItem('peliculas', JSON.stringify(peliculasGlobales));
        peliculaEnEdicion = null; // limpiar variable de edicion

        //cargar peliculas en el dasboard
        cargarPeliculas();

        //cerar o esconder el modal 
        bootstrap.Modal.getInstance(document.getElementById('modalAdd')).hide();

        //borrar los datos del modal 
        document.getElementById('formPelicula').reset();

}


//crear la funcion para editar las peliculas 

function editarPelicula(id) {
    //encontrar la pelicula para editar 
    let pelicula = peliculasGlobales.find((p)=> p.id === id);

    //si encuntra la pelicula llenamos el formulario 
    if (pelicula) {
        peliculaEnEdicion = pelicula;

        document.getElementById('inputTitulo').value = pelicula.titulo;
        document.getElementById('inputGenero').value = pelicula.genero;
        document.getElementById('inputDirector').value = pelicula.director;
        document.getElementById('inputAno').value = pelicula.ano;
        document.getElementById('inputCalificacion').value = pelicula.calificacion;
        document.getElementById('inputDescripcion').value = pelicula.descripcion;
        document.getElementById('inputImagen').value = pelicula.imagen;
        //cambiar titulo del modal 
        document.getElementById('modalAddLabel').textContent = 'Editar Pelicula';
        
        //mostar el modal 

        let modal = new bootstrap.Modal(document.getElementById('modalAdd'));
        modal.show();
    }
    
    
}

function eliminarPelicula(id){
    let confirmar = confirm ('deseas eliminar esta pelicula?');

    if (confirmar) {
        peliculasGlobales = peliculasGlobales.filter((p)=> p.id !== id );

    }

    localStorage.setItem('peliculas', JSON.stringify(peliculasGlobales));
    cargarPeliculas();

    alert('Pelicula eliminada con exito');
}

//ahora veremos los detalles de la pelicula 
function verDetalles(id){
    let pelicula = peliculasGlobales.find((p)=> p.id === id);

    if (pelicula) {
        document.getElementById('detallesTitulo').textContent = pelicula.titulo;
        document.getElementById('detallesGenero').textContent = pelicula.genero;
        document.getElementById('detallesDirector').textContent = pelicula.director;
        document.getElementById('detallesAno').textContent = pelicula.ano;
        document.getElementById('detallesCalificacion').textContent = pelicula.calificacion;
        document.getElementById('detallesDescripcion').textContent = pelicula.descripcion;
        document.getElementById('detallesImagen').src = pelicula.imagen;

         let modal = new bootstrap.Modal(document.getElementById('ModalDetalles'));
        modal.show();
    }
}