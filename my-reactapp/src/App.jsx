import { Route , Routes} from "react-router-dom";
import Dashbroad from "./Companents/Dashbroad";
import Deposit   from "./pages/Deposit";
import Withdraw from "./pages/withdraw";




function App() {
  

  return (
    <div>
      <Routes>
        <Route path="/" element={<Dashbroad />} />
        <Route path="/Deposit" element={<Deposit />} />
        <Route path="/Withdraw" element={<Withdraw/>} />
      </Routes>
    </div>
  );
}

export default App;