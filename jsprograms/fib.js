function fib(n)
{
let a=0
let b=1
for(let i=1;i<n;i++)
{
    console.log(a)
    let tot=a+b
    a=b
    b=tot
}

}
fib(10)