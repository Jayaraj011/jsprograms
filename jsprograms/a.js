function dupli()
{
let dup=[1,1,2,4,5,6,4,5]
let org=[]
for(let i=0;i<dup.length;i++)
{
    let exit=false
    for(let j=0;j<org.length;j++)
    {
        if(dup[i]==org[j])
        {
            exit=true
            break
        }
    }
    (!exit)
    {
        org.push(dup[i])
    }
}
console.log(org)
}
dupli()