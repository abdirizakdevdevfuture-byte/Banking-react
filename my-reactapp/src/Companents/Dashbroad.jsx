import {  Link } from "react-router-dom"
import { useEffect, useState } from "react"
import "../css/Dashbroad.css"

const Dashbroad = () => {

    const [Data, setData] = useState([]);
    const [withdraw, setwithdraw] = useState([])

    useEffect(() => {
        const transactions =
            JSON.parse(localStorage.getItem("transactions")) || [];
        const withdrawed =
            JSON.parse(localStorage.getItem("withdrawed"))  || [];

        setData(transactions);
        setwithdraw(withdrawed)
        
    }, []);

    return (
        <div className="main-dashroad">
            <nav className="navbar">
                <h1 className="brand-name">AQP Banking</h1>
                <Link to="/" className="nav-Link" >Dashbroad</Link>
                <Link to="/Deposit" className="nav-Link" >Deposit</Link>
                <Link to="/Withdraw" className="nav-Link">Withdraw</Link>
            </nav>

            <h1 className="trans-title">all transections you mad </h1>
            {Data.map((trans, index) => (
                <div className="trans-card" key={index}>
                    <p>Amount: {trans.amount}</p>
                    <p>Depositer name: {trans.Depositer_name}</p>
                    <p>Account number: {trans.account_number}</p>
                </div>
            ))}

            <h1 className="with-title">all the Withdrawed money</h1>
            {withdraw.map((drawed, index) => (
                <div className="with-card" key={index}>
                    <p>withdrawed Amount: {drawed.with_Amount}</p>
                    <p>withdrawer name: {drawed.with_name}</p>
                    <p>Account number: {drawed.with_Acc_num}</p>
                </div>
            ))}
        </div>
    )

}







export default Dashbroad