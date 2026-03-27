function digit(n)
{
    let dig=0
    while(n>0)
    {
       n=Math.floor(n/10)       
       dig=dig+1
    }
console.log("count the digit",dig)
}
digit(4566756)