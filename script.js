function admin(){
  let qty = parseFloat(document.getElementById("qty").value)||0;
  let harga = parseFloat(document.getElementById("harga").value)||0;
  let hasil = qty * harga;
  document.getElementById("hasil").innerText = hasil;
}