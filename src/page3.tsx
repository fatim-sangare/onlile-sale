import emoj from "./assets/emoj.jpg"
import logf from "./assets/logf.jpg"
import {  useNavigate } from "react-router"
import {  useState} from "react";
import { type FormEvent } from "react";


function Formulaire() {

     const navigate=useNavigate()
    const [message,setMessage]=useState(false)



    const soumettre= async(e:any)=>{
   e.preventDefault()
        const data=Object.fromEntries(new FormData(e.target))
        console.log('donnee envoyer',data);
        
   localStorage.setItem('Formule',JSON.stringify(data))
    setMessage(true)
            setTimeout(()=>{
                setMessage(false)
                 navigate('/Acceuil')
            },3000)
        

             }
 return <div className="bg-[#F1E1C7] h-200">
        {/*  la partie de header*/}
            <nav className="bg-[#C37E03] h-16">
                    <div className='flex justify-between'>
                    <img src={logf} alt="" className=' w-26 h-16' />
                    <ul  className='flex justify-between mr-20 text-xl mt-5 text-white '>

                        <li className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Menu</li>
                        <li onClick = {()=>navigate('/Acceuil')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Acceuil</li>
                        <li onClick = {()=>navigate('/Apropos')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>A propos</li>
                        <li   onClick = {()=>navigate('/')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Inscription</li>
                        <li   onClick = {()=>navigate('/Formulaire')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Commandez</li>
                    </ul>
                    </div>
                </nav>

        {/* la partie du main le body  */}
        <form className="bg-[#DDC3BB]  w-80 h-120 flex flex-col justify-between rounded-md m-auto mt-20 shadow-md " onSubmit={soumettre}>

            <div className="flex justify-between ">
                        <h1 className="text-2xl p-4 font-[italic] font-bold mt-10 absolute whitespace-nowrap -rotate-35">BIENVENUE CHEZ</h1>
                        <img src={logf} alt="" className="h-20 rounded-xl ml-42 mt-2" />
            </div>

            <div className=" mt-20 text-white " >
            
                    <input 
                        type="text"
                        name="nom"
                        id="nom"
                        placeholder="nom et prenom" required className="bg-[#4D5E27] rounded-md h-7 w-60 mt-2 ml-10 cursor-pointer hover:border bordr-white"/>
                    
                    <input type="tel"
                        name="numero" 
                        id="numero"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="numero" required className="bg-[#4D5E27] rounded-md h-7 w-60 mt-2 ml-10 cursor-pointer hover:border bordr-white"/>
                

                    <input type="text"
                        name="adresse"
                        placeholder="adresse" id="adresse" required className="bg-[#4D5E27] rounded-md h-7 w-60 mt-2 ml-10 cursor-pointer hover:border bordr-white " />
                

            <select name="menu" id="menu" required  className="bg-[#4D5E27] rounded-md h-7 w-60 mt-2 ml-10 cursor-pointer hover:border bordr-white"  >
                        <option value="">Atiéké</option>
                        <option value="">placali graine</option>
                        <option value="">foutou banane</option>
                        <option value="">gouagouassou</option>
                        <option value="">escarot</option>
                        <option value="">alloco</option>
            </select>
                    
                    <input type="number"  placeholder="Quantité" required name="quantite" id="quantite" className="bg-[#4D5E27] rounded-md h-7 w-60 mt-2 ml-10 cursor-pointer hover:border bordr-white"/>
                
                    
            </div>

            <button type="submit"  className="bg-[#C37E03] text-white rounded-md h-10 w-40 m-auto cursor-pointer hover:border bordr-white">submit</button>
            

        </form>

        {/* la partie du footer */}
            
            <nav className="bg-[#CBB44E] h-55 mt-30  cursor-pointer">
                <div className=" flex justify-between "> 
                
                    <ul className="mt-10 ml-10 text-xl font-[italic]">
                        <a href=""><li>Menu</li></a>
                        <a href=""><li>Acceuil</li></a>
                        <a href=""><li>A Propos</li></a>
                    </ul>
                    <ul className="mt-10 text-xl font-[italic]">
                        <a href=""><li>Connexion</li></a> 
                        <a href=""><li>Incription</li></a>
                    </ul>
                    <div className="mt-10 text-xl font-[italic]">
                        <h1  className="font-bold">Localisation</h1>
                        <a href=""><p>san-pedro :jb en face du lycée municipal</p></a>
                    </div>
                    <ul className="mt-10 text-xl font-[italic] mr-20">
                        <li className="font-bold">Contact</li>
                        <li>+225 67 83 90 26</li>
                        <li>+225 34 56 36 37</li>
                        <a href=""><li>123rftg7@gamail.com</li></a>
                    </ul>
                </div>
            </nav>

            
        {/* messaqge de confirmation  */}
        {message &&  (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-green-600">
                    <img src={emoj} alt="" className="w-50" /> Merci ✅
                    </h2>
                    <p className="mt-2">avec timfood regaler vous avce des plats delicieux 100% ivoirien .</p>
                </div>
                </div>
        )

        }
        

                
            </div>
        }
export default Formulaire