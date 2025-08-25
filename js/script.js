
let numberData = ['01806116522', '01854236633', '01822349411']
let pinData = ['6522', '6633', '9411']


document.getElementById('login-btn').addEventListener('click', (event)=>{
    // from reload close
    event.preventDefault()    
    
    let number = document.getElementById('number');
    let numberValue = number.value


    let pin = document.getElementById('pin');
    let pinValue = pin.value
    // console.log(pinValue);
    if(numberValue == '' && pinValue == ''){
        alert('Please fill the login form')
        return
    } else if(numberValue.length < 11){
        alert('must be 11 digit number')
        return
    } else if(pinValue.length < 4){
        alert('must be 4 digit pin')
        return
    }
    
    for(let i = 0; i<numberData.length; i++){
        console.log(numberData[i]);
        if(numberData[i] == numberValue && pinData[i] == pinValue){

            sessionStorage.setItem('numberSession', numberValue)
            sessionStorage.setItem('pinSession', pinValue)

            window.location.href = "./home.html"
        }
        
    }
    // console.log(numberValue, pinValue);
})