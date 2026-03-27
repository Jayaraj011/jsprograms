function neon(n)
{
    let squre=n*n
    let sum=0
    while(squre>0)
    {
        let rem=squre%10
        sum=sum+rem
        squre=Math.floor(squre/10)
    }
    if(sum==n)
    {
        console.log("neon number")
    }
    else{
        console.log("not")
    }

}
neon(9)