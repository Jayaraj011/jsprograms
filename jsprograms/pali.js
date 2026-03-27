function pali(n)
{
    let res=n.toString()
    let rem=res.split('').reverse().join('')
    if(res===rem)
    {
        console.log("palindrome")
    }
    else
    {
        console.log("not")
    }
}
pali("mom")