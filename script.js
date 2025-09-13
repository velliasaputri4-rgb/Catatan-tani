const form = document.getElementById("financeForm");
const transactionList = document.getElementById("transactionList");
const totalDisplay = document.getElementById("total");

// Ambil data dari localStorage
let transactions = JSON.parse(localStorage.getItem("taniFinance")) || [];

// Fungsi render transaksi
function renderTransactions() {
  transactionList.innerHTML = "";
  let total = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.className = t.type;
    li.innerHTML = `${t.type.toUpperCase()} - ${t.desc} : Rp ${t.amount.toLocaleString()}`;
    
    // update saldo
    if (t.type === "pemasukan") {
      total += t.amount;
    } else {
      total -= t.amount;
    }

    // tombol hapus
    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.style.marginLeft = "10px";
    delBtn.onclick = () => {
      transactions.splice(index, 1);
      saveAndRender();
    };

    li.appendChild(delBtn);
    transactionList.appendChild(li);
  });

  totalDisplay.textContent = "Rp " + total.toLocaleString();
}

// Simpan ke localStorage
function saveAndRender() {
  localStorage.setItem("taniFinance", JSON.stringify(transactions));
  renderTransactions();
}

// Submit form
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("type").value;
  const desc = document.getElementById("desc").value;
  const amount = parseInt(document.getElementById("amount").value);

  transactions.push({ type, desc, amount });
  form.reset();
  saveAndRender();
});

// Render pertama kali
renderTransactions();
