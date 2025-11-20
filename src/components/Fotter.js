
import { useContext } from "react";
import Usercontext from "../util/Usercontext";
const Footer = () => {
    const { user } = useContext(Usercontext);
    return (
        <>
            <div className="w-full h-96 bg-slate-300 text-white p-4">
                <h4 > Developed by -{user.name}</h4>
            </div>

        </>
    )
}

export default Footer;