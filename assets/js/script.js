// Datos simulados del usuario
const userData = {
    nombre: "Ana García",
    correo: "ana@ejemplo.com",
    ciudad: "Santiago"
  };
  
  // 1. Solución con Callbacks
  function obtenerUsuarioCallback(callback) {
    setTimeout(() => {
      callback(userData);
    }, 2000);
  }
  
  // Uso del callback
  obtenerUsuarioCallback((usuario) => {
    console.log(`Callback - Nombre: ${usuario.nombre}, Correo: ${usuario.correo}`);
  });
  
  // 2. Solución con Promesas
  function obtenerUsuarioPromesa() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(userData);
      }, 2000);
    });
  }
  
  // Consumo de la promesa 
  obtenerUsuarioPromesa()
    .then((usuario) => {
      console.log(`Promesa - Nombre: ${usuario.nombre}, Ciudad: ${usuario.ciudad}`);
    })
    .catch((error) => {
      console.error("Error:", error);
    });
  
  // 3. Solución con Async/Await
  async function obtenerUsuarioAsync() {
    try {
      const usuario = await obtenerUsuarioPromesa();
      console.log(`Async/Await - Nombre: ${usuario.nombre}, Correo: ${usuario.correo}, Ciudad: ${usuario.ciudad}`);
    } catch (error) {
      console.error("Error:", error);
    }
  }
  
  // Ejecutar la función async
  obtenerUsuarioAsync();