function Reverse(st){
let s =""
for (let i=0;i<st.length;i++){
    s = st[i] + s
}
return s
}
console.log(Reverse("bal"))

function CountChar(st){
    let s = st.replaceAll(' ','')
    return s.length
}
console.log(CountChar("test er"))
function Capit(st){
    let s = st.trim()
   let c= s[0].toUpperCase()
    let newString = c + s.slice(1)
    return newString
}
console.log(Capit("test er"))