import "./Flex6.css";
import Flex61 from "./Flex61";
import Flex6s from "./Flex6s";
import Flexh from "./Flexh";


function Flex6(){
    return(
        <div className="main">
            <div className="main1"><Flexh/></div>
             <div className="main2">
                <div className="main21"> 
                    <Flex61/>
                </div>
                <div className="main22"><Flex6s/></div>
             </div>
        </div>
    )
}
export default Flex6;