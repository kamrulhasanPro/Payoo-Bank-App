// transaction data 
let transactionData = []


// session user save
let mobileData = Number(sessionStorage.getItem('numberSession'))
let pinData = Number(sessionStorage.getItem('pinSession'))
        if(!mobileData && !pinData){
            window.location.href = './index.html'
        }
        
        // available balance 
        
        
function inputValueNumber(id){
    return Number(document.getElementById(id).value)
}

// input value machine
function inputValue(id){
    return document.getElementById(id).value
}

// input value number machine
function textInnerNumber(id){
    let balance = document.getElementById(id);
    let mainBalance = Number(balance.innerText)
    // console.log(mainBalance);
    return mainBalance;

}

// balance inner 
function balanceInner(value){

    let balance = document.getElementById('balance').innerText = value;
    // console.log(balance);
    return balance
    
}

// make id
function makeID(id){
    return document.getElementById(id);
}

// toggle control
function toggleControl(id){

        let toggle = document.getElementsByClassName('item')
        for(let i of toggle){
            // console.log(i);
            i.classList.add('hidden')
        }
        // console.log(toggle[1]);
        makeID(id).classList.remove('hidden')
}

// active control
function activeColor(id){
        const cardClass = document.getElementsByClassName('card')
        // console.log(card);
        for(let i of cardClass){
            // console.log(i);
            i.classList.remove('active')
        }
        
        id.classList.add('active')
    }
    // console.log(inputValueNumber('number'));

function transactionMake(){
        for(let i of transactionData){
        let list = document.createElement('li');
        list.innerHTML = `
            <li 
        class="bg-white py-3 px-4 rounded-xl border-[rgba(8,8,8,0.1)] border-1 flex justify-between items-center mb-4"
        >
          <!-- content -->
          <div class="flex items-center gap-5">
            <div class="bg-gray-300 p-2 rounded-full">
              <img src="./assets/wallet1.png" alt="">
            </div>
            <div>
              <h4 class="text-[1rem] font-semibold text-[rgba(8,8,8,0.7)]">${i.name}</h4>
              <p class="text-[12px] font-normal text-[rgba(8,8,8,0.7)]">${i.date}</p>
            </div>
          </div>

          <!-- more icon -->
          <div><i class="ri-more-2-fill text-2xl cursor-pointer"></i></div>
        </li>
        `

        
        makeID('list-parent').insertAdjacentElement('afterbegin', list);
    }
    transactionData = []
}


function transactionDataSave(transactionName){
    let dataSave = {
        name: transactionName,
        date: new Date().toLocaleString(),
    }

    return transactionData.push(dataSave)
}

// logout btn click 
makeID('logout-btn').addEventListener('click', ()=>{
    
        sessionStorage.removeItem('numberSession')
        sessionStorage.removeItem('pinSession')
        window.location.href = './index.html'
        
})


// toggle 
// document.getElementById('add-money').addEventListener('click', function(){

// })


// active color and toggle
// makeID('card-section').addEventListener('click', (event)=> {
//     // if()
//     // console.log(event.target.className.includes('card'));
//     if(event.target.classList.contains('card') || event.target.tagName == 'P' || event.target.tagName == 'IMG'){

//         let card = document.querySelectorAll('#card-section .card')
//         for(let i of card){
//             // console.log(i.classList.remove'active'));
//             i.classList.remove('active')
//         }
//         // console.log(event.target.tagName);
//         if(event.target.tagName == 'P'){
//             event.target.parentNode.classList.add('active')
//         }else if(event.target.tagName == 'IMG'){
//             event.target.parentNode.classList.add('active')
//         }else{
//             // console.log(event.target);
//             event.target.classList.add('active')
//         }
//         // console.log(card);
//     }
    
    
//     // console.log(event.target.id);
//     // console.log(event.target.id);
    


//     // reference below ->
    
//     // if(event.target.id == 'add-money' || event.target.tagName == 'P' || event.target.tagName == 'IMG'){
        
//     //     for(let i of toggle){
//         //         // console.log(i);
//         //         i.classList.add('hidden')
//         //     }
//         //     // console.log(toggle[1]);
//         //     toggle[0].classList.remove('hidden')
//         // }
//         // if(event.target.id == 'cashout' || event.target.tagName == 'P' || event.target.tagName == 'IMG'){
            
//     //     for(let i of toggle){
//     //         // console.log(i);
//     //         i.classList.add('hidden')
//     //     }
//     //     // console.log(toggle[1]);
//     //     toggle[1].classList.remove('hidden')
//     // }
    
// })

// Add money btn click
makeID('add-money-btn').addEventListener('click', (event)=>{
    

    
    event.preventDefault()
    const number = inputValueNumber('number')
    // console.log(numberValue);
    
    const pin = inputValueNumber('pin')
    // console.log(numberValue, pinValue);
    // console.log(pinData, pinValue);
    const amount = inputValueNumber('amount')
    // console.log(pin, number, amount);
    if(!number && !pin && !amount){
        alert('Please Form Fill Up')
        return;
    }

    if(String(number).length < 10){
        alert('Please Must Be 11 Digit Number');
        return;
    }

    if(String(pin).length < 4){
        alert('Please Must Be 4 Digit Pin');
        return;
    }
    
    if(pin === pinData && mobileData === number){
        // console.log('i am kamrul');
        // console.log(amountValue);
        
        let totalBalance = textInnerNumber('balance') + amount;
        // console.log(totalBalance); 
        // console.log(textInner('balance'));
        balanceInner(totalBalance)
        
        transactionDataSave('Add Money');
        document.getElementById('formSection').reset()

    }else{
        alert('Please Provide Valid Number and Pin')
    }


})


let agentNumberData = ['01822349411']
// cash out section 
makeID('cash-out-btn').addEventListener('click', (event)=>{
    // form reload off
    event.preventDefault()

    // agent number check 
    const agentNumber = inputValue('agent-number')

    // pin check
    const cashOutPin = inputValue('cash-out-pin')

    // amount check
    const cashOutAmount = inputValueNumber('cash-out-amount')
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

    if(Number(cashOutPin) !== pinData){
        alert('Enter Correct Pin');
        return;
    }
    if(!agentNumberData.includes(agentNumber)){
        alert('Enter Correct Agent Number');
        return;
    }


    // console.log(agentNumber);
    for(let a = 0; a<agentNumberData.length; a++){
        // console.log(a);
        if(agentNumber == agentNumberData[a] && cashOutPin == String(pinData)){
            // console.log('hi');
            if(Number(balance.innerText) >= cashOutAmount){
                totalWithdraw = textInnerNumber('balance') - cashOutAmount;
                balanceInner(totalWithdraw)

                transactionDataSave('Cash Out');
                document.getElementById('formSection1').reset()
            }else{
                alert('Balance Required')
                return;
            }
            
        }
    }



})
// transfer money section 
makeID('transfer-money-btn').addEventListener('click', (event)=>{
    // form reload off
    event.preventDefault()

    // agent number check 
    const transferNumber = inputValue('transfer-number')

    // pin check
    const transferPin = inputValue('transfer-pin')

    // amount check
    const transferAmount = inputValueNumber('transfer-amount')
    // console.log(cashOutAmount);

    if(transferPin === '' && transferNumber === '' && !transferAmount){
        alert('Please Form Fill Up')
        return;
    }
    if(transferAmount > textInnerNumber('balance')){
        alert('Balance Low');
        return
    }
    if(transferNumber.length < 11){
        alert('Please Must Be 11 Digit Number');
        return;
    }
    if(transferPin.length < 4){
        alert('Please Must Be 4 Digit Pin');
        return;
    }

    // console.log(agentNumber);
    for(let a = 0; a<agentNumberData.length; a++){
        // console.log(a);
        

        if(transferPin == String(pinData) ){
            // console.log('hi');
            if(Number(balance.innerText) >= transferAmount){
                totalWithdraw = textInnerNumber('balance') - transferAmount;
                balanceInner(totalWithdraw)
                
                transactionDataSave('Transfer Money');
                document.getElementById('formSection2').reset()
            }else if(textInnerNumber('balance') < 0){
                alert('Balance Required')
                return;
            }
            
        }else if(transferPin !== String(pinData)){
                alert('Pin Required')
                return;
            }
    }

})

// bonus
makeID('bonus-btn').addEventListener('click', (e)=>{
    e.preventDefault()

    let coupon = inputValue('coupon-number')
    if(coupon == 'kamrul'){
        let totalGift = textInnerNumber('balance') + 500;
        balanceInner(totalGift);
        transactionDataSave('Coupon Bonus');
        makeID('formSection3').reset()
    }else{
        alert('not match your coupon')
    }
    
})


// pay bill
makeID('pay-bill-btn').addEventListener('click', (e)=>{
    e.preventDefault()

    let billSelect = inputValue('bill-select')

    let billNumber = inputValue('bill-number')

    let billAmount = inputValueNumber('bill-amount')

    let billPin = inputValue('bill-pin')

    if(!billPin&& billNumber === '' && !billAmount){
        alert('Please Form Fill Up')
        return;
    }
    if(billAmount > textInnerNumber('balance')){
        alert('Balance Low');
        return
    }
    if(billNumber.length < 11){
        alert('Please Must Be 11 Digit Number');
        return;
    }
    if(billPin.length < 4){
        alert('Please Must Be 4 Digit Pin');
        return;
    }
    
    if(Number(billPin) !== pinData){
        alert('Enter Correct Pin');
        return;
    }

    if(Number(billPin) == pinData){
        let totalBill = textInnerNumber('balance') - billAmount;
        balanceInner(totalBill)

        transactionDataSave(billSelect);
        makeID('formSection4').reset()
    }

})


makeID('transaction').addEventListener('click', ()=>{
    transactionMake();
})

// toggle 

    const addMoney = makeID('add-money');
    addMoney.addEventListener('click', ()=>{
        toggleControl('add-money-form')
        activeColor(addMoney)

    });

    let cashOut = makeID('cashout');
    cashOut.addEventListener('click', ()=>{
        toggleControl('cash-out-form');
        activeColor(cashOut);
    })

    let transferMoney = makeID('transfer-money');
    transferMoney.addEventListener('click', ()=>{
        toggleControl('transfer-money-form');
        activeColor(transferMoney);
    })

    let bonus = makeID('bonus');
    bonus.addEventListener('click', ()=>{
        toggleControl('bonus-form');
        activeColor(bonus);
    })

    let payBill = makeID('pay-bill');
    payBill.addEventListener('click', ()=>{
        toggleControl("pay-bill-form");
        activeColor(payBill);
    })

    let transactionHistory = makeID('transaction');
    transactionHistory.addEventListener('click', ()=>{
        // console.log('ki')
        toggleControl("transaction-history");
        activeColor(transactionHistory);
    })