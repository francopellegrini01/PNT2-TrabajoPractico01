//TP1 - parte1: Acceso a elementos y recorrido de arrays

const productos = [
  { id: 1, nombre: "Remera", precio: 1500, categoria: "Ropa" },
  { id: 2, nombre: "Pantalón", precio: 2500, categoria: "Ropa" },
  { id: 3, nombre: "Zapatillas", precio: 8000, categoria: "Calzado" },
  { id: 4, nombre: "Gorra", precio: 1200, categoria: "Accesorios" },
  { id: 5, nombre: "Campera", precio: 9500, categoria: "Ropa" },
];

console.log("El primer producto es: ", productos[0]);

console.log("Mostrando todos los productos mediante for of: ");
for (const producto of productos) {
  console.log(`Producto: ${producto.nombre} - Precio: $${producto.precio}`);
}

console.log("Mostrando todos los productos mediante forEach: ");
productos.forEach((producto) => {
  console.log(`Producto: ${producto.nombre} - Precio: $${producto.precio}`);
});

//Tp1 - parte2: Métodos de transformación y filtrado

const nuevoVectorDeNombres = productos.map((producto) => producto.nombre);
console.log(
  "Nuevo vector con los nombres de los productos: ",
  nuevoVectorDeNombres,
);

const vectorDeRopa = productos.filter(
  (producto) => producto.categoria === "Ropa",
);
console.log("Mostrando productos que pertenezcan a la categoría 'Ropa')");
console.log(vectorDeRopa);

const vectorDeProductosCaros = productos.filter(
  (producto) => producto.precio >= 3000,
);
console.log("Mostrando productos cuyo precio sea meyor a $3000: ");
console.log(vectorDeProductosCaros);

const gorraEncontrada = productos.find(
  (producto) => producto.nombre === "Gorra",
);
console.log("¿se encontro gorra?: ", gorraEncontrada);
