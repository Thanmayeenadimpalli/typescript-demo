//Understanding simple datatypes- number, boolean,string
let UserName:string="Thanmayee"
let Age:number=20
let isHuman:boolean=true
console.log(UserName)
console.log(Age)
console.log(isHuman)
//Special types – any, unknown, void
//any datatype 
let mystery:any="Hello"
console.log(mystery)
//unknown datatype(safer version to any)
let Mystery:unknown="Demonstrating the unknown keyword"
if(typeof Mystery==="number"){
    console.log(Mystery)
}
// void datatype demonstration 
function demo(abcd:string): void{
    console.log(abcd)
}
demo("Tanu")