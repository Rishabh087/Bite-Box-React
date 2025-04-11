import { Component } from "react";
import { Outlet } from "react-router-dom";

// const About = ()  =>{
// return (

// )
// }

// export default About ;

//Class Based Componentes 

class About extends Component{
constructor(props){

    // console.log("constructor")
    super(props);   // Why super props ?

    this.state = {
        count : 0,
        count1 : 1 
    }

}

async componentDidMount(){
// Best place for api calling 
// console.log("componentdidmountcalled")
const data  = await fetch("");
const json  = await data.json() ;
}

render()
{
    // const{count } = this.state ; Destructuring
    // console.log("render-called")
 return (
<div>
<h1 className="bg">This is a about Page we are looking at using Class Componenet :{[this.state.count , this.state.count1]} </h1>
<Outlet/>
</div>
 )

}

}

export default About ;