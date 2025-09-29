const incomeData = JSON.parse(localStorage.getItem("incomeData")) || [];
const expenseData = JSON.parse(localStorage.getItem("expenseData")) || [];
let budgetChart = null;
gridBuild();

function addIncome() {
  const income = document.getElementById("income").value;
  const description = document.getElementById("source").value;

  const amount = parseFloat(income);
  if (!amount || amount <= 0) {
    return;
  }
  const newIncome = {
    id: Date.now(),
    description: description,
    amount: amount,
  };
  incomeData.push(newIncome);
  localStorage.setItem("incomeData", JSON.stringify(incomeData));
  gridBuild();
}

function gridBuild() {
  const bgrid = document.querySelector(".budget-grid");
  let gridHtml = `<div class="budheader incheader" >Income</div>
          <div class="budheader expheader" >Expense</div>`;
  let max_len = Math.max(incomeData.length, expenseData.length);
  for (let i = 0; i < max_len; i++) {
    if (incomeData[i]) {
      gridHtml += `<div class='inc_item'>
    <span>${incomeData[i].description}:${incomeData[i].amount.toFixed(2)}</span>
    <button class="del rounded-pill" onclick="removeInc(${
      incomeData[i].id
    })">❌</button>
    </div>`;
    } else {
      gridHtml += `<div></div>`;
    }
    if (expenseData[i]) {
      gridHtml += `<div class='exp_item'>
    <span>${expenseData[i].description}:${expenseData[i].amount.toFixed(
        2
      )}</span>
    <button class="del rounded-pill" onclick="removeExp(${
      expenseData[i].id
    })">❌</button>
    </div>`;
    } else {
      gridHtml += `<div></div>`;
    }
  }
  const incomeTotal = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const expenseTotal = expenseData.reduce((sum, item) => sum + item.amount, 0);
  gridHtml += `<div class="total-item totalInc" id="incomeT">${incomeTotal}</div>
          <div class="total-item totalExp" id="expenseT">${expenseTotal}</div>`;
  bgrid.innerHTML = gridHtml;
  updateChart();
}
function addExpense() {
  const description = document.getElementById("xsource").value;
  const expense = document.getElementById("expense").value;
  const incomeTotal = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const expenseTotal = expenseData.reduce((sum, item) => sum + item.amount, 0);

  const amount = parseFloat(expense);
  if (amount + expenseTotal > incomeTotal) {
    alert("No Sufficient Income for expense");
    return;
  }

  if (!amount || amount <= 0) {
    return;
  }

  const newExpense = {
    id: Date.now(),
    description: description,
    amount: amount,
  };
  expenseData.push(newExpense);
  localStorage.setItem("expenseData", JSON.stringify(expenseData));
  gridBuild();
}

function removeInc(id) {
  const index = incomeData.findIndex((item) => item.id === id);
  if (index > -1) {
    incomeData.splice(index, 1);
    localStorage.setItem("incomeData", JSON.stringify(incomeData));
    gridBuild();
  }
}
function removeExp(id) {
  const index = expenseData.findIndex((item) => item.id === id);
  if (index > -1) {
    expenseData.splice(index, 1);
    localStorage.setItem("expenseData", JSON.stringify(expenseData));
    gridBuild();
  }
}

function clearIncome() {
  if (incomeData.length == 0) {
    return;
  }
  incomeData.splice(0);
  localStorage.removeItem("incomeData");
  gridBuild();
}

function clearExpense() {
  if (expenseData.length == 0) {
    return;
  }
  expenseData.splice(0);
  localStorage.removeItem("expenseData");
  gridBuild();
}

function updateChart() {
  const incomeTotal = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const expenseTotal = expenseData.reduce((sum, item) => sum + item.amount, 0);

  const chartData = [
    { x: "Income", value: incomeTotal },
    { x: "Expenses", value: expenseTotal },
  ];
  if (budgetChart) {
    budgetChart.dispose();
  }
  budgetChart = anychart.pie(chartData);
  budgetChart.title("Budget overview");
  budgetChart.palette(["#28a745", "#dc3545"]);
  budgetChart.labels().format("{%x} : ${%value}( {%percentValue})");
  budgetChart.container("chartContain");
  budgetChart.draw();
}
