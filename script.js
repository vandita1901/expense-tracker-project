let expenses = [];

function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = document.getElementById("expenseAmount").value;
    let category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "") {
        alert("Please enter expense name and amount.");
        return;
    }

    let expense = {
        name: name,
        amount: Number(amount),
        category: category
    };

    expenses.push(expense);

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        list.innerHTML += `
            <tr>
                <td>${expense.name}</td>
                <td>${expense.category}</td>
                <td>₹${expense.amount}</td>
                <td>
                    <button class="delete-btn" onclick="deleteExpense(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalExpense").innerText = "₹" + total;
    document.getElementById("expenseCount").innerText = expenses.length;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
}