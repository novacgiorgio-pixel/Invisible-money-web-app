// LIGHT MODE AND DARK MODE TOGGLE
const modeButton = document.getElementById('mode');

modeButton.onclick = function () {
    document.body.classList.toggle('light-mode');
};

// DOM ELEMENTS
const expenseName = document.getElementById("expenseName");
const dailyCost = document.getElementById("dailyCost");
const daysGoal = document.getElementById("daysGoal");
const addBTN = document.getElementById("addBTN");
const resetData = document.getElementById("resetData");
const expenseList = document.getElementById("expenseList");
const totalSaved = document.getElementById("totalSaved");

// OBJECT LIST
const objects = [
    {
        object1: "Personal development or professional book",
        object2: "Monthly subscription to an educational platform (Udemy, Skillshare)",
        object3: "Basic wireless earbuds",
        object4: "Ergonomic computer mouse"
    },
    {
        object1: "Smart light bulbs for your home",
        object2: "Quality sportswear",
        object3: "Certified online course (e.g., digital marketing)",
        object4: "Fitness tracker (like Fitbit)"
    },
    {
        object1: "Mid-range smartphone (e.g., Xiaomi, Samsung A series)",
        object2: "Basic laptop for work and study",
        object3: "3-4 day city break in a European city",
        object4: "ETF fund for passive investment"
    },
    {
        object1: "High-performance laptop for creative work",
        object2: "Advanced professional certification courses",
        object3: "Entry-level mirrorless camera",
        object4: "Real estate crowdfunding investment"
    },
    {
        object1: "Down payment for an apartment or land",
        object2: "Stocks or diversified investment funds",
        object3: "Professional photo/video equipment",
        object4: "Around-the-world trip or major cultural experience"
    },
];

// DISPLAYABLE OBJECTS (HTML)
const object1 = document.getElementById("object1");
const object2 = document.getElementById("object2");
const object3 = document.getElementById("object3");
const object4 = document.getElementById("object4");

// ADD EXPENSE
addBTN.onclick = function () {
    const name = expenseName.value.trim();
    const cost = parseFloat(dailyCost.value);
    const days = parseInt(daysGoal.value);

    if (!name || isNaN(cost) || isNaN(days)) {
        alert("Complete the form");
        return;
    }

    const startDate = new Date();
    const expense = {
        name,
        cost,
        days,
        startDate: startDate.toISOString()
    };

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    addExpenseToDOM(expense, expenses);

    expenseName.value = '';
    dailyCost.value = '';
    daysGoal.value = '';
};

// ADD EXPENSE TO DOM
function addExpenseToDOM(expense, expenses) {
    const listItem = document.createElement('li');

    const nameP = document.createElement('p');
    nameP.classList.add('nameResult');
    nameP.textContent = expense.name;

    const priceP = document.createElement('p');
    priceP.classList.add('priceResult');
    priceP.textContent = `€${expense.cost.toFixed(2)}`;

    const progressContainer = document.createElement('div');
    progressContainer.classList.add('progressContainer');

    const progressBar = document.createElement('div');
    progressBar.classList.add('progress');
    progressContainer.appendChild(progressBar);

    const totalP = document.createElement('p');
    totalP.classList.add('totalCost');
    totalP.textContent = `Total: €0.00`;

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('deleteExpense');
    deleteButton.innerHTML = '✖';
    deleteButton.onclick = function () {
        expenseList.removeChild(listItem);
        const updatedExpenses = expenses.filter(e =>
            !(e.name === expense.name && e.cost === expense.cost && e.days === expense.days && e.startDate === expense.startDate)
        );
        localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
        updateTotalSaved(updatedExpenses);
    };

    listItem.appendChild(nameP);
    listItem.appendChild(priceP);
    listItem.appendChild(progressContainer);
    listItem.appendChild(totalP);
    listItem.appendChild(deleteButton);
    expenseList.appendChild(listItem);

    updateProgress(progressBar, totalP, new Date(expense.startDate), expense.days, expense.cost);
    updateTotalSaved(expenses);
}

// UPDATE PROGRESS BAR
function updateProgress(progressBar, totalP, startDate, totalDays, dailyCost) {
    function calculateProgress() {
        const now = new Date();
        const timeDiff = now - startDate;
        const daysPassed = Math.min(Math.floor(timeDiff / (1000 * 60 * 60 * 24)), totalDays);
        const percent = Math.min((daysPassed / totalDays) * 100, 100);
        const total = (daysPassed * dailyCost).toFixed(2);

        progressBar.style.width = percent + '%';
        totalP.textContent = `Total: €${total}`;
    }

    calculateProgress();
    setInterval(calculateProgress, 3600000); // every hour
}

// CALCULATE TOTAL SAVED
function updateTotalSaved(expenses) {
    let total = 0;
    const now = new Date();

    expenses.forEach(exp => {
        const startDate = new Date(exp.startDate);
        const daysPassed = Math.min(Math.floor((now - startDate) / (1000 * 60 * 60 * 24)), exp.days);
        if (daysPassed > 0) {
            total += daysPassed * exp.cost;
        }
    });

    totalSaved.textContent = `Total saved: €${total.toFixed(2)}`;
    displayObjects(total);
}

// DISPLAY OBJECTS BASED ON TOTAL
function displayObjects(total) {
    let index;

    if (total >= 5000) {
        index = 4;
    } else if (total >= 1000) {
        index = 3;
    } else if (total >= 200) {
        index = 2;
    } else if (total >= 50) {
        index = 1;
    } else {
        object1.textContent = "You can't buy something";
        object2.textContent = "";
        object3.textContent = "";
        object4.textContent = "";
        return;
    }

    object1.textContent = objects[index].object1;
    object2.textContent = objects[index].object2;
    object3.textContent = objects[index].object3;
    object4.textContent = objects[index].object4;
}


// RESET FUNCTION
resetData.onclick = function () {
    if (confirm("Are you sure you want to reset all data?")) {
        localStorage.removeItem('expenses');
        expenseList.innerHTML = '';
        totalSaved.textContent = 'Total saved: €0.00';
        object1.textContent = '';
        object2.textContent = '';
        object3.textContent = '';
        object4.textContent = '';
    }
};

// ON LOAD - LOAD LOCALSTORAGE DATA
window.onload = function () {
    const expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    expenses.forEach(expense => {
        addExpenseToDOM(expense, expenses);
    });
};
