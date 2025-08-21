Aprendizaje Esperado
Utilizar elementos de programación asíncrona para resolver un problema
simple distinguiendo los diversos mecanismos para su implementación
acorde al lenguaje JavaScript.
Actividad
Contexto del problema
Imagina que estás desarrollando una aplicación web que muestra
información básica de un usuario (nombre, correo y ciudad).
Sin embargo, esa información no está disponible de inmediato, sino que
debe "consultarse" a un servidor externo, lo que introduce asincronía en el
proceso.
El objetivo es aprender cómo manejar este tipo de situaciones en JavaScript
utilizando diferentes mecanismos de programación asíncrona.
Requerimientos:
Uso de Callbacks
1. Simula una función obtenerUsuarioCallback(callback) que después de
2 segundos retorne un objeto con los datos del usuario.
2. Usa el callback para imprimir en consola el nombre y correo del
usuario.
Uso de Promesas
1. Crea una función obtenerUsuarioPromesa() que retorne una Promise
y, tras 2 segundos, resuelva con los mismos datos del usuario.
2. Consume esa promesa con .then() y .catch() mostrando el nombre y la
ciudad del usuario en consola.
Uso de Async/Await
1. Implementa la función obtenerUsuarioAsync() que sea async y utilice
la promesa creada anteriormente.
2. Usa await para esperar el resultado y muestra en consola un mensaje
con todos los datos del usuario.