import "./Flexh.css"
import { CiSearch } from "react-icons/ci";
import h1 from"./h1.jpeg"

function Flexh(){ 
    return(
        <div className="main7">
            <div className="main71">
                <div className="main711"><img src={h1}/><p>Kans Resto</p></div>
                
            </div>
            <div className="main72">
                <div className="main721">
                    <div className="main7211"><input type="text" id="text" placeholder="Find food or bevarages"/></div>
                    <div className="main7212"><p><CiSearch /></p></div>
                </div>
            </div>
        </div>

    )
}
export default Flexh;