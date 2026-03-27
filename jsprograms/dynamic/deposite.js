var balance=500
function deposite(amount)
{

balance=balance+amount
console.log("deposite:",amount)
console.log("balance",balance)
}
deposite(1000)

function whithraw(amount)
{
    if(amount>balance)
    {
        console.log("error")
    }
    else
    {
balance=balance-amount
console.log("withdraw",amount)
console.log("balance",balance)
    }

}
whithraw(100)
function check()
{
    console.log("current balance",balance)
}
check()