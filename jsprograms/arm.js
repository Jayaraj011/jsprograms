function arm(n)
{
    n=n.toString()
    let sum=0
    let num=n
    while(num>0)
    {
        let rem=num%10              //153=153%10=3    15%10=5           1%10=1
        sum=sum+rem**n.length        //0=0+27=27       27=27+125=152    152+1=153
        num=parseInt(num/10)       //153/10=15       15/10=1
    }
    if(sum==n)
    {
        console.log("armstrong")
    }
    else{
        console.log("not")
    }
}
arm(153)