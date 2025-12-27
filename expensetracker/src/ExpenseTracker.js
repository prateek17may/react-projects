import React,{useState} from 'react';
import './ExpenseTracker.css';

const ExpenseTracker = () => {

    const [input,setInput] = useState('');
    const [amount,setAmount] = useState('');
    const [expenses,setExpenses] = useState([]);

    const handleAddExpense = () =>{
        if(!input || !amount) return;

        const newExpense = {
            id: expenses.length +1,
            title: input,
            amount: amount
        };
        setExpenses([...expenses,newExpense])
        setInput('')
        setAmount('')
    }
 
    function deleteExpense(id){
       setExpenses(expenses.filter((item) => item.id !== id))
    }
  return (
    <div>
        <h1>Expense Tracker</h1>
        <div>
            <input type='text' placeholder='Expense' value={input} onChange={(e) =>{setInput(e.target.value)}}/>
            <input type='number' placeholder='Amount' value={amount} onChange={(e) =>{setAmount(e.target.value)}}/>
            <br/>
            <button onClick={handleAddExpense}>Add Expense</button>
        </div>
        <ul className='expense-list'>
         {
             expenses.map((expense)=>(
                <li key={expense.id}>
                    <span>{expense.title}</span>
                    <span>{expense.amount}</span>
                    <button onClick={() =>deleteExpense(expense.id)}>Delete</button>
                </li> 
             ))
         } 
        </ul>
    </div>
  )
}

export default ExpenseTracker;