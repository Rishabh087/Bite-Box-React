import { createContext } from "react";

const Usercontext = createContext(

    {
        user: {
            name: "Dummy Name",
            email: "dummyemail@gmail.com"
        }
    }
);

export default Usercontext;

