const text = 'Guess the number';
let i = 0;


function type(){
    if(i < text.length ){
        document.querySelector('h1').textContent += text.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}

type();



const input = document.querySelector('.guess');
const btn = document.querySelector('.btn');

const answer = Math.floor(Math.random() * 20) + 1;

input.addEventListener('keypress', function(e){
    if(e.key === 'Enter') play();
})

btn.addEventListener('click', play);

function play(){
    const userNumber = document.querySelector('.guess').value; 
    console.log(userNumber);
    if(userNumber < 1 || userNumber > 20){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter an integer from 1 to 20!",
          });
    }

    else if(isNaN(userNumber)){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Enter a number!",
          });
    }

    else{
        if(userNumber > answer){
            Swal.fire("too high!");
        }
        else if(userNumber < answer){
            Swal.fire("too low!");
        }
        else{
            Swal.fire({
                title: "Correct!",
                imageUrl: "https://unsplash.it/400/200",
                imageWidth: 400,
                imageHeight: 200,
              });
        }
    }
}