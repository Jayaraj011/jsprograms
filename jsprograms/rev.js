function rev(n)
{
    let rev=0
    for(let i=1;i<n;i++)
    {
        let rem=n%10
        rev=rev*10+rem
        n=parseInt(n/10)
    }
    return rev
}
console.log(rev(456))