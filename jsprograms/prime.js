function prime(n)
{
if(n<=1)
{
    console.log("not")
    return;
}
for(let i=2;i<n;i++)
{
    if(n%i==0)
    {
        console.log("not")
        return false
    }
}
console.log("prime")
}
prime(6)
