// contador en memoria
document.addEventListener('DOMContentLoaded', function() {
  var cartCount = 0;

  // Actualiza la visualización del contador
  
  function updateCartDisplay(){
    var el = document.getElementById('contador-carrito');
    if (el) el.textContent = cartCount;
    document.querySelectorAll('.cart-count').forEach(function(node){
      node.textContent = cartCount;
    });
  }

  updateCartDisplay();

  // Asigna manejadores de clic a todos los botones "Agregar al carrito"
  document.querySelectorAll('.agregar-al-carrito').forEach(function(btn){
    btn.addEventListener('click', function(){ cartCount++; updateCartDisplay(); });
  });
});
