// import { useState } from "react"

// const Section = ({title , description , isOnline , setIsOnline , setVisibleSection}) =>{

//     // const [isOnline , setIsOnline] = useState(false)  ; power is taken by the parent

//     return(
//     <>
//     <div className="border border-black p-2 m-2">
//     <h3 className="font-bold texl-xl ">{title}</h3>
//     {isOnline ?
//     (<button className="cursor-pointer underline mt-2" onClick={() => setIsOnline("")}>Hide</button>):
//     (<button className="cursor-pointer underline mt-2" onClick={() => setIsOnline(true)}>Show</button>)
//     }
//     {isOnline && <p className="pt-1">{description}</p> }
//   </div>
//     </>
//     )

// }

// const Instamart = () =>{

//     const [visibleSection , setVisibleSection ] = useState("")

//     return(
//     <>
//     <h1 className="text-3xl p-2 m-2 font-bold">Instamart</h1>
//     <Section
//      title={"About Instamart"}
//       description={"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"
//       }
//       isOnline ={visibleSection === "about"}
//       setIsOnline={()=> setVisibleSection("about")}
      
//       />
//     <Section title={"Support Instamart"} description={"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"
//     }
//     isOnline ={visibleSection === "support"}
//     setIsOnline={()=>setVisibleSection("support")}
//     />
//     <Section title={"Team Instamart"} description={"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"   
//     }
//     isOnline ={visibleSection === "team"}
//     setIsOnline={()=>setVisibleSection("team")}
//     />
//     </>)
// }

// export default Instamart ;



import { useState } from "react";

const Section = ({ title, description, isOnline, setIsOnline }) => {
  return (
    <div className="border border-orange-300 bg-orange-50 rounded-xl p-4 m-4 shadow-sm">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-xl text-[#d44a28]">{title}</h3>
        {isOnline ? (
          <button
            className="text-sm text-avocado-green underline hover:text-[#74a14e] transition"
            onClick={() => setIsOnline("")}
          >
            Hide
          </button>
        ) : (
          <button
            className="text-sm text-avocado-green underline hover:text-[#74a14e] transition"
            onClick={() => setIsOnline(true)}
          >
            Show
          </button>
        )}
      </div>
      {isOnline && <p className="mt-3 text-gray-700 text-sm leading-relaxed">{description}</p>}
    </div>
  );
};

const Instamart = () => {
  const [visibleSection, setVisibleSection] = useState("");

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold text-center text-[#f97316] mt-6 mb-4">
        Instamart
      </h1>

      <Section
        title="About Instamart"
        description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium..."
        isOnline={visibleSection === "about"}
        setIsOnline={() => setVisibleSection("about")}
      />

      <Section
        title="Support Instamart"
        description="Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..."
        isOnline={visibleSection === "support"}
        setIsOnline={() => setVisibleSection("support")}
      />

      <Section
        title="Team Instamart"
        description="Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur..."
        isOnline={visibleSection === "team"}
        setIsOnline={() => setVisibleSection("team")}
      />
    </div>
  );
};

export default Instamart;
