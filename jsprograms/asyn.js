function test()
{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("start")
        },2000)
    })
}
async function solve() {
    console.log("welcome")
    let res=await test()
    console.log(res)
    console.log("End")
}
solve()