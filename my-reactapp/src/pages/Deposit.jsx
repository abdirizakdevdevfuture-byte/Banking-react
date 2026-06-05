import { useState } from "react"


const Deposit = () => {

    const [amount, setAmount] = useState([]);
    const [Depositer_name, setDepositer_name] = useState();
    const [account_number, setaccount_number] = useState();


    const handleSubmit = (e) => {
        e.preventDefault();

        //strore the values in local storage 
        const transaction = {
            amount,
            Depositer_name,
            account_number
        };

        const transactions =
            JSON.parse(localStorage.getItem("transactions")) || [];

        transactions.push(transaction);

        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );

        alert("Data deposited sesscfully");


        console.log(amount)
        console.log(Depositer_name)
        console.log(account_number)

    }







    return (
        <div className="main-desposit">
            <h1>Deposit</h1>
            <p>This is the Deposit page.</p>
            <form onSubmit={handleSubmit} >
                <input type="number" name="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter the Amount" />
                <input type="text" name="Depositer_name" value={Depositer_name} onChange={(e) => setDepositer_name(e.target.value)} placeholder="Enter Depositer name" />
                <input type="text" name="account_number" value={account_number} onChange={(e) => setaccount_number(e.target.value)} placeholder="Enter  account number" />
                <button type="submit">Deposit</button>
            </form>
        </div>
    )
}



export default Deposit