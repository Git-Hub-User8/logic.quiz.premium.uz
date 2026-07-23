// Premium kodlar
const premiumCode1 = "SenTestlarniBajar";
const premiumCode2 = "MantiqiyroqKodiSeniki";

// Mantiqiy 2
function checkCode1() {

    let code = document.getElementById("code1").value.trim();

    if(code === premiumCode1){

        alert("✅ Kod to'g'ri!");

        window.location.href = "mantiqiy2.html";

    }else{

        alert("❌ Premium kod noto'g'ri!");

    }

}

// Mantiqiyroq 2
function checkCode2() {

    let code = document.getElementById("code2").value.trim();

    if(code === premiumCode2){

        alert("✅ Kod to'g'ri!");

        window.location.href = "mantiqiyroq2.html";

    }else{

        alert("❌ Premium kod noto'g'ri!");

    }

}

// Enter bosilganda kodni tekshirish
document.addEventListener("DOMContentLoaded", () => {

    const code1 = document.getElementById("code1");
    const code2 = document.getElementById("code2");

    if(code1){
        code1.addEventListener("keypress", function(e){
            if(e.key === "Enter"){
                checkCode1();
            }
        });
    }

    if(code2){
        code2.addEventListener("keypress", function(e){
            if(e.key === "Enter"){
                checkCode2();
            }
        });
    }

});