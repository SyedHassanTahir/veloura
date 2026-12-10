"use client";

import { useEffect, useState } from "react";


export default function SettingsForm(){


const [form,setForm]=useState({

storeName:"",
email:"",
phone:"",
address:"",
jazzcash:"",
easypaisa:"",
askariBank:""

});


const [loading,setLoading]=useState(false);





useEffect(()=>{


async function loadSettings(){

try{


const res = await fetch("/api/admin/settings");

const data = await res.json();


if(data.settings){

setForm({

storeName:data.settings.storeName || "",
email:data.settings.email || "",
phone:data.settings.phone || "",
address:data.settings.address || "",
jazzcash:data.settings.jazzcash || "",
easypaisa:data.settings.easypaisa || "",
askariBank:data.settings.askariBank || "",

});


}


}
catch(error){

console.log(error);

}


}


loadSettings();


},[]);








function handleChange(
e:React.ChangeEvent<HTMLInputElement>
){


setForm({

...form,

[e.target.name]:e.target.value

});


}







async function saveSettings(){


try{


setLoading(true);


const res = await fetch(
"/api/admin/settings",
{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

});


const data = await res.json();


if(data.success){

alert("Settings Saved Successfully");

}
else{

alert("Something went wrong");

}



}
catch(error){

console.log(error);

alert("Error saving settings");


}
finally{

setLoading(false);

}


}









return (

<div className="space-y-10">



{/* STORE INFORMATION */}

<div className="
rounded-2xl
border
bg-white
p-6
space-y-5
">


<h2 className="text-xl font-semibold">
Store Information
</h2>



<div className="grid md:grid-cols-2 gap-5">


<input

name="storeName"

value={form.storeName}

onChange={handleChange}

placeholder="Store Name"

className="
rounded-xl
border
p-3
"

/>



<input

name="email"

value={form.email}

onChange={handleChange}

placeholder="Store Email"

className="
rounded-xl
border
p-3
"

/>



<input

name="phone"

value={form.phone}

onChange={handleChange}

placeholder="Phone Number"

className="
rounded-xl
border
p-3
"

/>




<input

name="address"

value={form.address}

onChange={handleChange}

placeholder="Store Address"

className="
rounded-xl
border
p-3
"

/>



</div>


</div>







{/* PAYMENT SETTINGS */}


<div className="
rounded-2xl
border
bg-white
p-6
space-y-5
">


<h2 className="text-xl font-semibold">
Payment Settings
</h2>



<div className="grid md:grid-cols-2 gap-5">


<input

name="jazzcash"

value={form.jazzcash}

onChange={handleChange}

placeholder="JazzCash Number"

className="
rounded-xl
border
p-3
"

/>



<input

name="easypaisa"

value={form.easypaisa}

onChange={handleChange}

placeholder="Easypaisa Number"

className="
rounded-xl
border
p-3
"

/>




<input

name="askariBank"

value={form.askariBank}

onChange={handleChange}

placeholder="Askari Bank Account"

className="
rounded-xl
border
p-3
"

/>



</div>


</div>







<button

onClick={saveSettings}

disabled={loading}

className="
rounded-xl
bg-[#C8A45D]
px-8
py-3
font-semibold
text-black
hover:opacity-90
transition
"

>


{
loading
?
"Saving..."
:
"Save Settings"
}


</button>






</div>


);


}