function showMessage(){
    alert("Selamat datang di GlowShop Digital ✨");
}

function sendMessage(){

    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;

    if(nama === "" || email === ""){
        alert("Harap isi semua data!");
    } else {
        document.getElementById("hasil").innerHTML =
        "Terima kasih " + nama + ", pesan berhasil dikirim!";
    }

}
