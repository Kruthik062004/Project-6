document.getElementById("Value")


var a=0

function inc(){
    a+=1
    
    value.innerHTML=`<span style="color:green;">${a}</span>`
}

function de(){
    a-=1
    value.innerHTML=`<span style="color:red;">${a}</span>`
}

function re(){
    a=0
    value.textContent=a
}