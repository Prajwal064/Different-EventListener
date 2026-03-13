
let aud1 = new Audio('./37.mp3')
let aud2= new Audio('./28.mp3')
let aud3 = new Audio('./32.mp3')
let aud4 = new Audio('./34.mp3')
let aud5 = new Audio('./33.mp3')
let aud6 = new Audio('./25.mp3')
let aud7 = new Audio('./36.mp3')
let aud8 = new Audio('./29.mp3')
let box = document.querySelector(".box")

document.body.addEventListener("keypress",function(va){
   // console.log(dets);
   if(va.key === 'p'){
      aud1.play()
   }
    if(va.key === 'a'){
      aud2.play()
   }
    if(va.key === 'd'){
      aud3.play()
   }
    if(va.key === 'h'){
      aud4.play()
   }
    if(va.key === 'g'){
      aud5.play()
   }
    if(va.key === 'k'){
      aud6.play()
   }
    if(va.key === 'j'){
      aud8.play()
   }
   box.innerHTML = va.key;

})




