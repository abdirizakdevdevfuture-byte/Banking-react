import { useState } from "react"


const Withdraw = () => {
    
    const [with_Amount, setWithAmount] = useState("");
    const [with_name, setWithName ] = useState("");
    const [with_Acc_num, setWith_Acc_Num]= useState("");

    

    const handleSubmit = (e) => {
        e.preventDefault();

         const Withdrawer = {
            with_Amount,
            with_name,
            with_Acc_num
        };

        const withdrawed = JSON.parse(localStorage.getItem("withdrawed"))  || [];

        
        withdrawed.push(Withdrawer);

        localStorage.setItem(
            "withdrawed",
            JSON.stringify(withdrawed)
        );

        


        alert("WithDrawed sesscfully")
        setWithAmount("");
        setWithName("");
        setWith_Acc_Num("");

        console.log(with_Amount)
        console.log(with_name)
        console.log(with_Acc_num)

    } 



    return (
        <div className="with-draw-container">
            <h1> withdraw here </h1>
            <form onSubmit={handleSubmit}>
                <input type="number"
                 value={with_Amount}
                  onChange={(e) =>  
                  setWithAmount(e.target.value)} 
                  placeholder="Enter Withdraw Amount.."
                  
                  />
                <input type="text"
                 value={with_name} 
                 onChange={(e) =>
                setWithName(e.target.value) } 
                placeholder="Enter the Withdraw name.."
                
                />
                <input type="number"
                value={with_Acc_num}
                onChange={(e) =>
                setWith_Acc_Num (e.target.value)  }  
                placeholder="Enter the Account num.."
                
                />
                <button type="submit">Wirthdraw</button>
            </form>
        </div>
    )
}




export default  Withdraw