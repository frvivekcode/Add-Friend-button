
var cards=document.querySelectorAll(".card");



cards.forEach(function(card){


var stranger=card.querySelector(".h5")
var btn=card.querySelector(".add")

var check=0;
btn.addEventListener("click",function(){
    
    if(check==0){
    stranger.innerHTML="Friend"
    stranger.style.color="Green"
    btn.innerHTML="Remove"
    check=1;
    }
    else if(check==1){
    stranger.innerHTML="Stranger"
    stranger.style.color="Red"
    btn.innerHTML="Add"
    check=0;
    }
})

})
