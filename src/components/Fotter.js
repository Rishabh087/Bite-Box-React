
import { useContext } from "react";
import Usercontext from "../util/Usercontext";
const Footer = () =>{
    const {user} = useContext(Usercontext);
    return(
        <>
        
        <h4> Developed by - {user.name}</h4>
        </>    
    )   
}

export default Footer ;