function mostrarPrecio(zona) {
  if (zona === 'Polanco') {
    document.getElementById('precio-Polanco').textContent = "Precio: $5,200,000 MXN";
  } else if (zona === 'Roma') {
    document.getElementById('precio-Roma').textContent = "Precio: $3,800,000 MXN";
  }
}
