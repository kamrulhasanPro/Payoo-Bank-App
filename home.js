
// session user save
let mobileData = Number(sessionStorage.getItem('numberSession'))
let pinData = Number(sessionStorage.getItem('pinSession'))
        if(!mobileData && !pinData){
            window.location.href = './index.html'
        }
        
        // available balance 
let balance = document.getElementById('balance');
let mainBalance = Number(balance.innerText)


// Add money btn click
document.getElementById('add-money-btn').addEventListener('click', (event)=>{
    

    
    event.preventDefault()
    const number = document.getElementById('number')
    const numberValue = Number(number.value)
    // console.log(numberValue);
    
    const pin = document.getElementById('pin')
    const pinValue = parseInt(pin.value)
    // console.log(numberValue, pinValue);
    // console.log(pinData, pinValue);
    const amount = document.getElementById('amount')
    const amountValue = parseInt(amount.value)
    
    if(number.value === '' && pin.value === '' && amount.value === ''){
        alert('Please Form Fill Up')
        return;
    }

    if(number.value.length < 11){
        alert('Please Must Be 11 Digit Number');
        return;
    }
    if(pin.value.length < 4){
        alert('Please Must Be 4 Digit Pin');
        return;
    }
    
    if(pinValue === pinData && mobileData === numberValue){
        // console.log('i am kamrul');
        // console.log(amountValue);
        
        let totalBalance = mainBalance + amountValue;
        // console.log(totalBalance); 

        balance.innerText = totalBalance;
        
        document.getElementById('formSection').reset()

    }else{
        alert('Please Provide Valid Number and Pin')
    }
})


// logout btn click 
document.getElementById('logout-btn').addEventListener('click', ()=>{
    console.log('object');
    sessionStorage.removeItem('numberSession')
    sessionStorage.removeItem('pinSession')
    
    window.location.href = './index.html'
    
    
})


// toggle 
// document.getElementById('add-money').addEventListener('click', function(){

// })


// active color and toggle
document.getElementById('card-section').addEventListener('click', (event)=> {
    // if()
    // console.log(event.target.className.includes('card'));
    if(event.target.classList.contains('card') || event.target.tagName == 'P' || event.target.tagName == 'IMG'){

        let card = document.querySelectorAll('#card-section .card')
        for(let i of card){
            // console.log(i.classList.remove'active'));
            i.classList.remove('active')
        }
        // console.log(event.target.tagName);
        if(event.target.tagName == 'P'){
            event.target.parentNode.classList.add('active')
        }else if(event.target.tagName == 'IMG'){
            event.target.parentNode.classList.add('active')
        }else{
            // console.log(event.target);
            event.target.classList.add('active')
        }
        // console.log(card);
    }
    
    
    // console.log(event.target.id);
    // console.log(event.target.id);
    
    let toggle = document.querySelectorAll('#toggle .item')
    // console.log(event.target.tagName);

    document.getElementById('add-money').addEventListener('click', ()=>{
        console.log('add');
        for(let i of toggle){
            // console.log(i);
            i.classList.add('hidden')
        }
        // console.log(toggle[1]);
        toggle[0].classList.remove('hidden')
    });

    document.getElementById('cashout').addEventListener('click', ()=>{
        console.log('add');
        for(let i of toggle){
            // console.log(i);
            i.classList.add('hidden')
        }
        // console.log(toggle[1]);
        toggle[1].classList.remove('hidden')
    })

    // reference below ->
    
    // if(event.target.id == 'add-money' || event.target.tagName == 'P' || event.target.tagName == 'IMG'){
        
    //     for(let i of toggle){
        //         // console.log(i);
        //         i.classList.add('hidden')
        //     }
        //     // console.log(toggle[1]);
        //     toggle[0].classList.remove('hidden')
        // }
        // if(event.target.id == 'cashout' || event.target.tagName == 'P' || event.target.tagName == 'IMG'){
            
    //     for(let i of toggle){
    //         // console.log(i);
    //         i.classList.add('hidden')
    //     }
    //     // console.log(toggle[1]);
    //     toggle[1].classList.remove('hidden')
    // }
    
})


let agentNumberData = ['01822349411']
// cash out section 
document.getElementById('cash-out-btn').addEventListener('click', (event)=>{
    // form reload off
    event.preventDefault()

    // agent number check 
    const agentNumber = document.getElementById('agent-number').value

    // pin check
    const cashOutPin = document.getElementById('cash-out-pin').value

    // amount check
    const cashOutAmount = Number(document.getElementById('cash-out-amount').value)
    // console.log(cashOutAmount);

    if(cashOutPin === '' && agentNumber === '' && !cashOutAmount){
        alert('Please Form Fill Up')
        return;
    }

    if(agentNumber.length < 11){
        alert('Please Must Be 11 Digit Number');
        return;
    }
    if(cashOutPin.length < 4){
        alert('Please Must Be 4 Digit Pin');
        return;
    }

    // console.log(agentNumber);
    for(let a = 0; a<agentNumberData.length; a++){
        // console.log(a);
        if(agentNumber == agentNumberData[a] && cashOutPin == String(pinData)){
            // console.log('hi');
            if(Number(balance.innerText) >= cashOutAmount){
                totalWithdraw = Number(balance.innerText) - cashOutAmount;
                balance.innerText = totalWithdraw;

                document.getElementById('formSection1').reset()
            }else{
                alert('Problem')
                return;
            }
            
        }
    }

})