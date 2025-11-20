import { useRouteError } from "react-router-dom"
const Error = () => {
    const err = useRouteError();
    // we can do the destructuring on the fly as const {status , statusText } =  useRouteError() ; 
    return (
        <>
            <h1>OOooops!</h1>
            <h2>something went wrong!!!!</h2>
            <h3>Status:{err.status}</h3>
            <h3>Status Text :{err.statusText}</h3>
        </>
    )
}
export default Error