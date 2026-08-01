// Reservation Form

const form = document.querySelector(".reservation-form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Thank you! Your table has been reserved.");

    form.reset();

});
const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

    if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

};

topBtn.onclick = function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};