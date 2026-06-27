import axios from "axios";
import {useState} from "react";

function ContactForm(){

const[data,setData]=useState({

name:"",
email:"",
phone:""

});

const change=(e)=>{

setData({...data,[e.target.name]:e.target.value});

};

const submit=async(e)=>{

e.preventDefault();

if(!data.name||!data.email||!data.phone){

alert("Fill all fields");

return;

}

await axios.post("http://localhost:5000/api/contacts",data);

window.location.reload();

};

return(

<form onSubmit={submit}>

<input
name="name"
placeholder="Name"
onChange={change}
/>

<input
name="email"
placeholder="Email"
onChange={change}
/>

<input
name="phone"
placeholder="Phone"
onChange={change}
/>

<button>Add Contact</button>

</form>

);

}

export default ContactForm;