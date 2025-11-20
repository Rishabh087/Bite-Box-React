import { useEffect, useState } from "react";
const useOnline = () => {
    const [isOnline, setIsOnline] = useState(true);

    useEffect(() => {
        const handelOnline = () => {
            setIsOnline(true);
        }
        const handelOffline = () => {
            setIsOnline(false);
        }
        window.addEventListener("offline", handelOffline)
        window.addEventListener("online", handelOnline)
        return () => {
            window.removeEventListener("offline", handelOffline);
            window.removeEventListener("online", handelOnline);
        }

    }, [])
    return isOnline;
}
export default useOnline;