function max()
{
let sum=[12,13,11,6,80,100]
let maximum=sum[0]
let minimum=sum[0]
for(let i=1;i<sum.length;i++)
{
    if(sum[i]>maximum)
    {
        maximum=sum[i]
    }
    else if(sum[i]<minimum)
    {
        minimum=sum[i]
    }
}
console.log("maximum",maximum)
console.log("minimum",minimum)
}
max()