// remove dublicate
function dublicate()
{
    let dub=[1,2,34,2,5,7,8]
    let org=[]
    for(let i=0;i<dub.length;i++)
    {
        var exit=false
        for(let j=0;j<org.length;j++)
        {
            if(dub[i]==org[j])
            {
                exit=true
                break
            }
        }
    
    if(!exit)
    {
        org.push(dub[i])
    }
}
    console.log(org)
}
dublicate()

//find dublicate
function find()
{
let dup=[12,3,1,2,5,5,6,7,1]
let org=[]
let dub=[]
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
        if(!exit)
        {
            org.push(dup[i])
        }
        else{
            if(!dub.includes(dup[i]))
            {
                dub.push(dup[i])
            }
        
    }

}
console.log(dub)
}
find()