// document.getElementById("depositbtn").addEventListener("click", withdrawMoney);
// function withdrawMoney() {
//   const depositinput = document.getElementById("depositinput");
//   const depositvalue = depositinput.innerText;

//   const depositdollar = document.getElementById("depositdollar");

//   const depositdollartext = depositdollar.innerText;
//   depositdollartext.innerText =
//     parseFloat(depositvalue) + parseFloat(depositdollartext);
//   depositinput.value = "";
// }
// Deposit
document.getElementById("depositbtn").addEventListener("click", depositMoney);

function depositMoney() {
  const depositInput = document.getElementById("depositinput");
  const amount = parseFloat(depositInput.value);

  if (isNaN(amount) || amount <= 0) {
    alert("Enter valid deposit amount");
    return;
  }

  const deposit = document.getElementById("depositdollar");
  const balance = document.getElementById("balance");

  deposit.innerText = parseFloat(deposit.innerText) + amount;
  balance.innerText = parseFloat(balance.innerText) + amount;

  depositInput.value = "";
}

// Withdraw
document.getElementById("withdrawbtn").addEventListener("click", withdrawMoney);

function withdrawMoney() {
  const withdrawInput = document.getElementById("withdrawinput");
  const amount = parseFloat(withdrawInput.value);

  if (isNaN(amount) || amount <= 0) {
    alert("Enter valid withdraw amount");
    return;
  }

  const withdraw = document.getElementById("withdraw");
  const balance = document.getElementById("balance");

  const currentBalance = parseFloat(balance.innerText);

  if (amount > currentBalance) {
    alert("Insufficient balance");
    return;
  }

  withdraw.innerText = parseFloat(withdraw.innerText) + amount;
  balance.innerText = currentBalance - amount;

  withdrawInput.value = "";
}
