import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFinanceStore } from "../store/financeStore";

function Home() {
    const {incomes, expenses ,goal,setGoal, fetchData,addIncome, addExpense, deleteIncome,deleteExpense,updateIncome,updateExpense} = useFinanceStore();

    const [incomeSource, setIncomeSource] = useState("");
    const [incomeAmount, setIncomeAmount] = useState("");
    const [expenseTitle, setExpenseTitle] = useState("");
    const [expenseAmount, setExpenseAmount] = useState("");

    const [goalName, setGoalName] = useState("");
    const [goalAmount, setGoalAmount] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        fetchData();
    }, []);

    const totalIncome = incomes.reduce((sum, item )=> sum + item.amount, 0);
    const totalExpense = expenses.reduce((sum, item)=> sum + item.amount, 0);
    const saving = totalIncome - totalExpense;

    const months = goal && saving > 0 ? Math.ceil(goal.amount / saving) : 0;

    const logout = ()=> {
        localStorage.clear();
        navigate(".login");
        window.location.reload();
    };

    return(
        <div className="container">
            <nav className="navbar">
                <h2>Finance Tracker </h2>
                <div>
                    <Link to="/profile">Profile </Link>
                    <button onClick={logout}>Logout</button>
                </div>
            </nav>
            <div className="summary">
                <div className="box">
                    <h3>Income</h3>
                    <p>${totalIncome}</p>
                </div>

                <div className="box">
                    <h3>Expenses</h3>
                    <p>${totalExpense}</p>
                </div>
                <div className="box">
                    <h3>Saving</h3>
                    <p>${saving}</p>
                </div>
                <div className="grid">
                    <section className=" card">
                        <h3>Add Income</h3>
                        <input placeholder="Source" value={incomeSource} onChange={(e) => setIncomeSource(e.target.value)}/>

                        <input type="number" placeholder="Amount" value={incomeAmount} onChange={(e) => setIncomeAmount(e.target.value)} />
                        <button 
                        onClick={() => {
                            addIncome(incomeSource, Number(incomeAmount));
                            setIncomeSource("");
                            setIncomeAmount("");

                        }}
                        > Add income</button>
                        {incomes.map((income)=>(
                            <div className="item" key={income._id}>
                                <span>{income.source} - ${income.amount}</span>

                                <div>
                                    <button onClick={() =>{
                                        const newSource = prompt ("New Source ", income.source);
                                        const newAmount = prompt("New amount", String(income.amount));
                                        
                                        if(newSource && newAmount ) {
                                            updateIncome(income._id, newSource, Number(newAmount));
                                        }


                                    }}> Edit </button>

                                    <button onClick={() => deleteIncome(income._id)}>Delete</button>
                                </div>
                            </div>


                        ))}

                    </section>
                    
                    <section className="card">
                        <h3>Add Expense</h3>

                        {/* <input placeholder="Expense Title" value={expenseTitle} onChange={(e) => setExpenseTitle(e.target.value)}
                           /> */}

                          <input type="number" placeholder="Amount" value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />

                          <button onClick={() => {
                            addExpense(expenseTitle, Number(expenseAmount));
                            setExpenseAmount("");
                            setExpenseTitle("");
                          }}>
                            Add Expense
                          </button>

                          {expenses.map((expense) => (
                            <div className="item" key={expense._id}>
                                <span>{expense.title} - ${expense._id}</span>
                                <div>
                                    <button onClick={() => {
                                        const newTitle = prompt("New title", expense.title);
                                        const newAmount = prompt("New Amount", String(expense.amount));

                                        if(newTitle && newAmount ){ 
                                            updateExpense(expense._id, newTitle, Number(newAmount));
                                        }
                                    }}> Edit </button>

                                    <button onClick={() => deleteExpense(expense._id)}>
                                        Delete
                                    </button>
                                </div>
                            </div>

                           
                          ))}
                          
                    </section>
                </div>

                <section className="card goal-card">
                    <h3>Set Financial Goal</h3>

                    <input placeholder="Goal Name" value={goalName} onChange={(e) => setGoalName(e.target.value)} />

                    <input type="number" placeholder="Goal amount" value={goalAmount} onChange={(e)=> setGoalAmount(e.target.value)} />

                    <button onClick={()=> {
                        setGoal(goalName, Number(goalAmount));
                        setGoalName("");
                        setGoalAmount("");
                    }}> Save Goal </button>

                    {goal && (
                        <div className="goal-result">
                            <h4>{goal.name}</h4>
                            <p>Goal Amount : ${goal.amount}</p>
                            <p>Months needed:{" "}
                                {saving >0 ? `${months} months(s) ` : "saves mus be better"}
                            </p>
                        </div>
                    )}
                </section>



            </div>
        </div>
    )
}

export default Home;
