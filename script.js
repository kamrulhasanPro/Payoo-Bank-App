
let numberData = [01806116522, 01854236633, 01822349411]
let pinData = [6522, 6633, 9411]


document.getElementById('login-btn').addEventListener('click', (event)=>{
    // from reload close
    event.preventDefault()    
    
    let number = document.getElementById('number');
    let numberValue = parseInt(number.value)


    let pin = document.getElementById('pin');
    let pinValue = parseInt(pin.value)

    for(let i = 0; i<numberData.length; i++){
        // console.log(numberData[i]);
        if(numberData[i] == numberValue && pinData[i] == pinValue){

            sessionStorage.setItem('numberSession', numberValue)
            sessionStorage.setItem('pinSession', pinValue)

            window.location.href = "./home.html"
        }else{
            console.log('something is wrong');
        }
        
    }
    console.log(numberValue, pinValue);



})