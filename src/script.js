function makePayment() {
  const name = document.getElementById("name").value;
  const cardNumber = document.getElementById("cardNumber").value;
  const cvv = document.getElementById("cvv").value;
  const amount = document.getElementById("amount").value;

  const message = document.getElementById("message");
  const payBtn = document.getElementById("payBtn");
  const loader = document.getElementById("loader");
  const btnText = document.getElementById("btnText");

  // Validation
  if (!name || !cardNumber || !cvv || !amount) {
    message.textContent = "❌ Please fill all fields";
    message.className = "text-red-500 text-center mt-4";
    alert("Please fill all fields");
    return;
  }

  if (cardNumber.length < 12 || cvv.length !== 3) {
    message.textContent = "❌ Invalid card details";
    message.className = "text-red-500 text-center mt-4";
    alert("Invalid card details");
    return;
  }

  
  payBtn.disabled = true;
  loader.classList.remove("hidden");
  btnText.textContent = "Processing...";
  message.textContent = "";
  
  setTimeout(() => {
    const success = Math.random() > 0.3; // 70% success

    loader.classList.add("hidden");
    payBtn.disabled = false;
    btnText.textContent = "Pay Now";

    if (success) {
      message.textContent = "✅ Payment Successful!";
      message.className = "text-green-600 text-center mt-4 font-semibold";
    } else {
      message.textContent = "❌ Payment Failed. Try again.";
      message.className = "text-red-500 text-center mt-4";
    }
  }, 2000);
}

function qrGen(){
  setTimeout(function(){
    const cardNumber = document.getElementById("cardNumber").value;
  const amount = document.getElementById("amount").value;
  const qrText = document.getElementById("name").value;
  const qrImg = document.getElementById("qrimg");
  
  const qrMsg = `${qrText}_CardDetail-${cardNumber}_Amount-${amount}_TransactionStatus-${message.textContent}`;
  
    if(!qrText || !cardNumber || !amount){
        alert("Please fill all fields to generate QR code");
        return;
    }

     qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrMsg}`;
    
  },2000)

}

// const cardNumber = document.getElementById("cardNumber").value;
//   const amount = document.getElementById("amount").value;
//   const qrText = document.getElementById("name").value;
//   const qrImg = document.getElementById("qrimg");
  
//   const qrMsg = `${qrText}_${cardNumber}_${amount}`;
  
//     if(!qrText || !cardNumber || !amount){
//         alert("Please fill all fields to generate QR code");
//         return;
//     }

//      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrMsg}`;
    