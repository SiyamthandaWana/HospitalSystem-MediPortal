import { Link } from "react-router-dom";
import HospitalSystemCRUD from "./HospitalSystemCRUD";

const Lounge = () => {
    return (
        <main >
                <h1>Assistant Page</h1>
                    <Link to="/home">Home</Link>

                   <HospitalSystemCRUD /> 
        </main>
    )
}

export default Lounge
