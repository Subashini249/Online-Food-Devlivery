function increase(btn){
    let qty = btn.previousElementSibling;
    qty.innerText = parseInt(qty.innerText) + 1;
}
function decrease(btn){
    let qty = btn.nextElementSibling;
    let value = parseInt(qty.innerText);
    if(value > 1) qty.innerText = value - 1;
}
function addToCart(item){
    let popup = document.getElementById("popup");
    popup.innerText = "✅ " + item + " added to cart";
    popup.style.display = "block";
    setTimeout(()=>{ 
        popup.style.display = "none"; 
        window.location.href = "payment.html"; 
    }, 3000);
}