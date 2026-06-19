const text = document.getElementById("text");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    transactionList.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((transaction) => {
        const li = document.createElement("li");

        li.classList.add(
            transaction.amount > 0 ? "plus" : "minus"
        );

        li.innerHTML = `
            <span>${transaction.text}</span>
            <span>
                ₹${transaction.amount}
                <button class="delete-btn"
                onclick="removeTransaction(${transaction.id})">
                X
                </button>
            </span>
        `;

        transactionList.appendChild(li);

        if (transaction.amount > 0) {
            income += transaction.amount;
        } else {
            expense += Math.abs(transaction.amount);
        }
    });

    const balance = income - expense;

    incomeEl.textContent = `₹${income}`;
    expenseEl.textContent = `₹${expense}`;
    balanceEl.textContent = `₹${balance}`;

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function addTransaction() {
    if (
        text.value.trim() === "" ||
        amount.value.trim() === ""
    ) {
        alert("Please enter all fields");
        return;
    }

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);

    text.value = "";
    amount.value = "";

    updateUI();
}

function removeTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    updateUI();
}

addBtn.addEventListener("click", addTransaction);

updateUI();