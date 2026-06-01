var curtir = document.getElementById("like");
let status = false; 

curtir.addEventListener("click", () => {
    if(status === false){
        curtir.innerText = "Não curtido 👎🏽🐙"
        status = true
    }else {
        curtir.innerText= "Curtido 👍🏽😜"
        status = false
    }
        
}) 
