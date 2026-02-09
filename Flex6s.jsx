import "./Flex6s.css"
import h2 from "./im2.jpg"
import { GoTrash } from "react-icons/go";
import h3 from "./im3.jpg"
import h4 from "./im8.jpg"
 import{ IoMdInformationCircleOutline } from "react-icons/io";


function Flex6s(){
    return(
        <div className="mains">
            <div className="mains1">
                <div className="mains11">
                    <div className="mains111"><p>Customer Information</p></div>
                    <div className="mains112"><p><IoMdInformationCircleOutline /></p></div>
                </div>
                <div className="mains12">
                    <div className="mains121">
                        <div className="mains1211"><p>Customer name</p></div>
                        <div className="mains1212"><p>Emir eyeer</p></div>
                    </div>
                    <div className="mains122">
                        <div className="mains1221">
                            <div className="mains12211"><p>Number of person</p></div>
                            <div className="mains12212"><p>12 person table</p></div>
                        </div>
                        <div className="mains1222"><button>-</button><p>12</p><button><a>+</a></button></div>
                    </div>
                </div>
            </div>
            <div className="mains2">
                <div className="mains21"><p>Current order</p></div>
                <div className="mains22">
                    <div className="mains221">
                        <div className="mains2211"><img src={h2}/></div>
                        <div className="mains2212">
                            <div className="mains22121"><p>Japanese Chicken Gyoza</p></div>
                            <div className="mains22122"><p>Rp 81.700.00</p></div>
                            <div className="mains22123"><button>-</button><p>2</p><button><a>+</a></button></div>
                        </div>
                        <div className="mains2213"><p><GoTrash /></p></div>
                    </div>
                    <div className="mains222">
                        <div className="mains2211"><img src={h3}/></div>
                        <div className="mains2212">
                            <div className="mains22121"><p>2pcs of Amazing Avocado</p></div>
                            <div className="mains22122"><p>Rp 68.700,00</p></div>
                            <div className="mains22123"><button>-</button><p>2</p><button><a>+</a></button></div>
                        </div>
                        <div className="mains2213"><p><GoTrash /></p></div>
                    </div>
                    <div className="mains223">
                        <div className="mains2211"><img src={h4}/></div>
                        <div className="mains2212">
                            <div className="mains22121"><p>healthy Kids Meal</p></div>
                            <div className="mains22122"><p>Rp 83.700,00</p></div>
                            <div className="mains22123"><button>-</button><p>4</p><button><a>+</a></button></div>
                        </div>
                        <div className="mains2213"><p><GoTrash /></p></div>
                    </div>
                </div>
            </div>
            <div className="mains3">
                <div className="mains31"><p>Payment Summary</p></div>
                <div className="mains32">
                    <div className="mains321"><p>SubTotal</p></div>
                    <div className="mains322"><p>Rp 1.298.000.00</p></div>
                </div>
                <div className="mains33">
                    <div className="mains321"><p>Discount Sales</p></div>
                    <div className="mains322"><p>-Rp 120.000.00 </p></div>
                </div>
                <div className="mains34">
                    <div className="mains321"><p>Total Tax</p></div>
                    <div className="mains322"><p>Rp 40.000 </p></div>
                </div>
                <div className="mains35">-------------------------------------------</div>
                <div className="mains36">
                    <div className="mains361"><p>Total</p></div>
                    <div className="mains362"><p>Rp 1.218.000.00</p></div>
                </div>
                <div className="mains37"><button>order Now</button></div>
            </div>
        </div>

    )
}

export default Flex6s