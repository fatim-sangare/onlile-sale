import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import { type FormEvent } from "react"

function Formule() {

const navigate=useNavigate();
const [message,setMessage]=useState(false)

 const soumettre= async(e:FormEvent<HTMLFormElement>)=>{
   e.preventDefault()
  try {
     const data=Object.fromEntries(new FormData(e.currentTarget))
    console.log("donner envoyer:",data);
    const req =await fetch('http://localhost:3005/Formule',{
      method:'POST',
      body:JSON.stringify(data),
      headers: {'content-type': 'application/json'}
    });

    if(!req.ok){
      alert("Erreur lors de l'inscription")
      return;
    }
    // localStorage.setItem('jwt',token)
    localStorage.setItem('Formule',JSON.stringify(data))
    setMessage(true)

     setTimeout(()=>{
      setMessage(false);
         navigate("/Acceuil")
    },3000);
  }
   catch (error) {
    alert(error)
     }
   
  }


    //  async function submit(e:FormEvent<HTMLFormElement>)
    //   {
    //     e.preventDefault()
    //     const data=Object.fromEntries(new FormData(e.currentTarget))
    //      console.log(data);
         

    //     const req = await fetch('http://lacalhost:3002/user',
    //   {
    //     method:'POST',
    //     body:JSON.stringify(data),
    //     headers:{'content-type':'application/json'}
    //     })

    //     const json=await req.json()
    //     console.log(json);

    //     if (json.status) {
    //         localStorage.setItem('user',json.data)
    //        navigate('/')
    //     }
    //     else {
    //         alert(json.message)
    //     }
        
    //  };

     
  return <div className="">  

    <form action="" onSubmit={soumettre}  className="h-80 w-80 bg-[#F1E1C7] m-auto mt-40 rounded-md shodaw-md ">

        <input 
        type="text"
        name="nom" 
        id="nom"
          placeholder=" nom"
          className="mt-5 ml-10 bg-white h-8 w-60 rounded-md hover:border border-[#C37E03]" required/>

        <input 
            type="text"
            name="prenom" 
            id="prenom"
            placeholder=" prenom"
              className="mt-5 ml-10 bg-white h-8 w-60 rounded-md hover:border border-[#C37E03]" required/>


        <input 
            type="email"
            name="email" id="email" placeholder="email"  className="mt-5 ml-10 bg-white h-8 w-60 rounded-md hover:border border-[#C37E03]" required/>



        <input 
        type="password" 
        name="password" id="password"  placeholder="mot de passe" className="mt-5 ml-10 bg-white h-8 w-60 rounded-md hover:border border-[#C37E03]" required
        />

        <button type="submit" className="mt-10 ml-20  bg-[#C37E03] text-white h-10 w-40 rounded-md hover:bg-white  hover:text-[#C37E03]">submit</button>
        

    </form>

    {/* messaqge de confirmation  */}
    {message &&  (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h2 className="text-2xl font-bold text-green-600">
                  ✅ Formulaire soumis !
                </h2>
                <p className="mt-2">Vos informations ont été enregistrées avec succès.</p>
              </div>
            </div>
    )

    }
      

    </div>
}
export default Formule