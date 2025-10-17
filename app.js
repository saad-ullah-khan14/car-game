var move;
var x = 0;
var img2 = document.getElementById('img2');
var redLight = document.getElementById('red');
var greenLight = document.getElementById('green');
var isRedActive = false;
var isGreenActive = false;

setInterval(() => {
    
    var currentTime = Date.now() % 6000; 
    
    if (currentTime < 3000) {
        RedActive = true;
        GreenActive = false;
        redLight.style.background = 'red';
        greenLight.style.background = 'gray';
    } else {
        RedActive = false;
        GreenActive = true;
        redLight.style.background = 'gray';
        greenLight.style.background = 'green';
    }
}, 100);

function start(){
    clearInterval(move);
    move = setInterval(() => {
        x += 5;
        img2.style.marginLeft = x + 'px';
        if(x > 800 && x < 900) {
            if(RedActive) {
                clearInterval(move);
                alert('You Loss! Red light violation!');
                resetGame();
            } else if(GreenActive) {
                clearInterval(move);
                alert('You Win! Green light success!');
                resetGame();
            }
        }
        
      }, 50);
}

function stop() {
    clearInterval(move);
}

