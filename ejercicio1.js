// Ejercicio 1.1 para generar data de prueba
const nombres = ["Ana", "Luis", "Carlos", "Maria", "Pedro", "Sofia"];
const ciudades = ["Guatemala", "Mixco", "Villa Nueva", "Antigua"];
const colores = ["azul", "rojo", "verde", "negro"];
const idiomas = ["es", "en"];
const temas = ["dark", "light"];
const tagsDisponibles = ["tag1", "tag2", "tag3", "tag4"];

function randomFecha(inicio, fin) {
  return new Date(inicio.getTime() + Math.random() * (fin.getTime() - inicio.getTime()));
}

let bulk = [];

for (let i = 0; i < 100000; i++) {
  let compras = [];
  let comprasCount = Math.floor(Math.random() * 5) + 1;

  for (let j = 0; j < comprasCount; j++) {
    compras.push({
      producto: Math.random() < 0.4 ? "Producto 1" : "Producto " + (Math.floor(Math.random() * 5) + 2),
      fecha: randomFecha(new Date(2024, 0, 1), new Date())
    });
  }

  bulk.push({
    nombre: nombres[Math.floor(Math.random() * nombres.length)],
    email: `user${i}@mail.com`,
    fecha_registro: randomFecha(new Date(2023, 0, 1), new Date()),
    puntos: Math.floor(Math.random() * 1000),
    historial_compras: compras,
    direccion: {
      calle: "Calle " + i,
      ciudad: ciudades[Math.floor(Math.random() * ciudades.length)],
      codigo_postal: Math.floor(Math.random() * 9000) + 1000
    },
    tags: [
      tagsDisponibles[Math.floor(Math.random() * tagsDisponibles.length)],
      "tag2"
    ],
    activo: Math.random() > 0.3,
    notas: "Usuario generado automáticamente",
    visitas: Math.floor(Math.random() * 500),
    cantidad_amigos: Math.random() < 0.2 ? 1200 : Math.floor(Math.random() * 800),
    preferencias: {
      color: colores[Math.floor(Math.random() * colores.length)],
      idioma: idiomas[Math.floor(Math.random() * idiomas.length)],
      tema: temas[Math.floor(Math.random() * temas.length)]
    }
  });

  if (bulk.length === 1000) {
    db.usuarios.insertMany(bulk);
    bulk = [];
  }
}

if (bulk.length > 0) {
  db.usuarios.insertMany(bulk);
}

// 1.2 Realizar la siguientes consultas
//Usuarios activos con más de 500 puntos
db.usuarios.find({activo: true, puntos: { $gt:500 }});

//Usuarios que han comprado el producto "Producto 1" en la última semana.
var hace7Dias = new Date()
hace7Dias.setDate(hace7Dias.getDate() - 7)

db.usuarios.find({
  historial_compras: {
    $elemMatch: {
      producto: "Producto 1",
      fecha: { $gte: hace7Dias }
    }
  }
})

//Usuarios con la etiqueta "tag2" y que tienen más de 100 visitas.
db.usuarios.find({
  tags: "tag2",
  visitas: { $gt: 100 }
})

//Usuarios con preferencias de color "azul" y que tienen entre 1000 y 2000 amigos.
db.usuarios.find({
  "preferencias.color": "azul",
  cantidad_amigos: { $gte: 1000, $lte: 2000 }
})

// 1.3 Realice una evaluación del rendimiento de cada consulta.
//Usuarios activos con más de 500 puntos
db.usuarios.find({activo: true, puntos: { $gt:500 }}).explain("executionStats");

//Usuarios que han comprado el producto "Producto 1" en la última semana.
var hace7Dias = new Date()
hace7Dias.setDate(hace7Dias.getDate() - 7)

db.usuarios
  .find({
    historial_compras: {
      $elemMatch: {
        producto: "Producto 1",
        fecha: { $gte: hace7Dias }
      }
    }
  })
  .explain("executionStats");

//Usuarios con la etiqueta "tag2" y que tienen más de 100 visitas.
db.usuarios.find({
  tags: "tag2",
  visitas: { $gt: 100 }
}).explain("executionStats");

//Usuarios con preferencias de color "azul" y que tienen entre 1000 y 2000 amigos.
db.usuarios.find({
  "preferencias.color": "azul",
  cantidad_amigos: { $gte: 1000, $lte: 2000 }
}).explain("executionStats");

// 1.4. Diseño de Índices
db.usuarios.createIndex({ activo: 1, puntos: 1 })

db.usuarios.createIndex({
  "historial_compras.producto": 1,
  "historial_compras.fecha": 1
})

db.usuarios.createIndex({ tags: 1, visitas: 1 })

db.usuarios.createIndex({
  "preferencias.color": 1,
  cantidad_amigos: 1
})

db.usuarios.getIndexes()

// 1.7. Resuelva y comente
db.usuarios.find({
  activo: true,
  puntos: { $gt: 500 },
  visitas: { $gte: 100 },
  tags: { $size: 3 }
}).explain("executionStats")


