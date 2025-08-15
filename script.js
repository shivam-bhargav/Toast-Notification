let toastBox = document.getElementById("toastBox");
let successMsg = `<img src="./svg/check.svg" id="check"> Successfully submitted`;
let errorMsg = `<img src="./svg/xmark.svg" id="error"> Please fix the error!`;
let invalidMsg = `<img src="./svg/excl.svg" id="warn"> Invalid input, check again`;
function showToast(msg){
    let toast = document.createElement("div");
    toast.classList.add("toast");
    toast.innerHTML = msg;
    toastBox.appendChild(toast);
    
    console.log(msg);
    if(msg.includes("error")){
        // console.log(toast);
        toast.classList.add("error");
    }
    if(msg.includes("warn")){
        toast.classList.add("warn");
    }
    setTimeout(()=>{
        toast.remove();
    },5500);
}