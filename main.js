
const abrirCarritoBoton=document.getElementById("abrirCarritoBoton");
const cerrarCarritoBoton=document.getElementById("cerrarCarritoBoton");
let botonCompra=document.getElementById("botonCompra");
let carritoInterno=document.getElementById("carritoInterno");
let carritoFisico= document.getElementById("carrito");
const total=document.getElementById("total");
const terminarCompra=document.getElementById("terminar-compra");


abrirCarritoBoton.addEventListener("click", () => {
    carritoFisico.classList.toggle("show");
})

cerrarCarritoBoton.addEventListener("click",() => {
    carritoFisico.classList.toggle("show");
})



let carrito=JSON.parse(localStorage.getItem("carrito")) || [];

function guardarEnLocal() {
    localStorage.setItem("carrito", JSON.stringify (carrito));
}



function agregarACarrito() {
    carritoInterno.innerHTML="";
    carrito.forEach((producto)=>{
        carritoInterno.innerHTML += `
        <div>
            <h3>${producto.nombre}</h3>
            <p>$${producto.costo}</p>
        </div> `;
    })
    let calculo= calculoTotal()

    total.innerHTML=`<p class="total">Total= $${calculo}</p>`
}

function agregarBotones(productos){
    const botones= document.querySelectorAll(".botonCompra");

    const arrayBoton= Array.from(botones);

    arrayBoton.forEach((boton) => {
        boton.addEventListener("click", (event) => {
            let id=event.target.closest(".producto").dataset.id;

            let producto=productos.find((p)=> String(p.id) ==id);

            carrito.push({...producto});
            agregarACarrito ();
            guardarEnLocal();
        })
    })
}


function calculoTotal() {
    let total=carrito.reduce((acc,el) =>{
        return acc+=el.costo
    }, 0)
    return total
}

async function renderizar() {
    const rawData = await fetch("./elementos.json");
    const data = await rawData.json();

    const perfoTatu=document.getElementById("perfoTatu");

    perfoTatu.innerHTML= "";

    data.elementos.forEach(item => {
        const div=document.createElement("div");


        div.innerHTML=`
        <section class="tarjetas">
            <div class="producto" data-id="${item.id}">
            <h2>${item.nombre}</h2>
            <p>$${item.costo}</p>
            <img class="img" src="${item.img}">
            <button class="botonCompra">Comprar</button>
            </div>
        </section> `
        perfoTatu.appendChild(div)

    });
    agregarBotones(data.elementos);
}


terminarCompra.addEventListener("click", () =>{

    let calculo=calculoTotal()
    Swal.fire({
    title: "Terminaste la compra",
    text: `El total es $${calculo}`,
});
    carrito=[];

    agregarACarrito()
    guardarEnLocal()

})

document.addEventListener("DOMContentLoaded", () =>{
    renderizar()
    agregarACarrito()
})