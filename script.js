import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
 getFirestore,
 collection,
 addDoc,
 getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCNE7cKb37OdO7nUz2Ib-amQ5sya_OBbgM",
  authDomain: "cloud-notes-app-fdd4d.firebaseapp.com",
  projectId: "cloud-notes-app-fdd4d",
  storageBucket: "cloud-notes-app-fdd4d.firebasestorage.app",
  messagingSenderId: "864542558080",
  appId: "1:864542558080:web:2868cfa4d9bb34bed62365",
  measurementId: "G-06RQ3BCK1M"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.addExpense = async function(){

    let name =
    document.getElementById("expenseName").value;

    let amount =
    document.getElementById("expenseAmount").value;

    if(name==="" || amount===""){
        alert("Enter all details");
        return;
    }

    await addDoc(collection(db,"expenses"),{
        name:name,
        amount:Number(amount)
    });

    document.getElementById("expenseName").value="";
    document.getElementById("expenseAmount").value="";

    loadExpenses();
}

async function loadExpenses(){

    let expenseList =
    document.getElementById("expenseList");

    expenseList.innerHTML="";

    let total=0;

    const querySnapshot =
    await getDocs(collection(db,"expenses"));

    querySnapshot.forEach((doc)=>{

        let data=doc.data();

        total += data.amount;

        expenseList.innerHTML += `
        <div class="expense">
        ${data.name} - ₹${data.amount}
        </div>`;
    });

    document.getElementById("total").innerHTML =
    "Total Expense: ₹" + total;
}

loadExpenses();