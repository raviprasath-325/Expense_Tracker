let total = 0;

function addExpense() {
  const name = document.getElementById("expenseName").value;
  const amount = document.getElementById("expenseAmount").value;

  if (name === "" || amount === "") {
    alert("Please enter expense name and amount");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `<span>${name}</span><span>₹${amount}</span>`;

  document.getElementById("expenseList").appendChild(li);

  total += parseFloat(amount);
  document.getElementById("totalAmount").innerText = total;

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
}
