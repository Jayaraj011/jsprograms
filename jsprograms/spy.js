function spy(n)
{
    let product=1
    let sum=0
    let num=n
    while(num>0)                            //123
    {
        let rem=num%10                      //123%10=3   12%10=2  1%10=1
        sum=sum+rem                         //0+3=3      3+2=5    5+1=6
        product=product*rem                 //1=1*3=3    3*2=6   6*1=6
        num=Math.floor(num/10)              //123/10=12  12/10=1

    }
    if(sum==product)
    {
        console.log("spy")
    }
    else{
        console.log("not")
    }
}
spy(123)