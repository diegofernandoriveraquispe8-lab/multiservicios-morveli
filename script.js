let carrito = [];

function scrollCatalogo(){
document.getElementById("catalogo")
.scrollIntoView({
behavior:"smooth"
});
}

function agregar(producto){

carrito.push(producto);

document.getElementById("contador")
.innerText = carrito.length;

let item =
document.createElement("li");

item.textContent = producto;

document.getElementById("lista")
.appendChild(item);

}

function comprarWhatsapp(){

if(carrito.length===0){
alert("Tu carrito está vacío");
return;
}

let mensaje =
"Hola MORVELI, deseo comprar:%0A%0A";

carrito.forEach(producto=>{
mensaje += "• " + producto + "%0A";
});

window.open(
"https://wa.me/51999999999?text="+mensaje,
"_blank"
);

}