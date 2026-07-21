function applyLoan(bank){

let url = "";

// 🔗 Apne links yaha paste karo
if(bank === "HDFC Bank"){
url = "https://www.hdfcbank.com/personal/borrow/popular-loans";
}
else if(bank === "ICICI Bank"){
url = "https://www.icicibank.com/personal-banking/loans";
}
else if(bank === "SBI Bank"){
url = "https://sbi.co.in/web/personal-banking/loans";
}
else if(bank === "Axis Bank"){
url = "https://www.axisbank.com/retail/loans";
}

// new tab me open
window.open(url, "_blank");

}