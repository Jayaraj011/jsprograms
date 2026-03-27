function perfect(n)
{
let sum=0
for(let i=1;i<n;i++)
{
    if(n%i==0)          //6%1==0   6%2==0   6%3==0
    {
        sum=sum+i         //1      //1+2=3   3+3=6
    }
}
if(sum===n)
{
    console.log(n,"perfect")
}
else{
    console.log(n,"not")
}
}
perfect(6)