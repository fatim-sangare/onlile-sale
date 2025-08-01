
import escagot from './assets/escagot.jpeg'
import atiéké from './assets/atiéké.jpeg'
import foutou from './assets/foutou.jpeg'
import aloko from './assets/aloko.jpeg'
import placali from './assets/placali.jpeg'
import sauce from './assets/sauce.jpeg'
import graine from './assets/graine.jpeg'
import logf from "./assets/logf.jpg"
import commande from "./assets/commande.jpg"
import pouletbraise from "./assets/pouletbraise.jpeg"
import { useNavigate } from "react-router"
import { useState } from "react"

function Apropos() {

    const navigate=useNavigate()
    const [menu,setMenu]=useState(false)

    return <div className="bg-[#F1E1C7] h-350">
    <nav className="bg-[#C37E03] h-16">
            <div className='flex justify-between'>
             <img src={logf} alt="" className=' w-26 h-16' />
             
             <ul  className='flex justify-between mr-20 text-xl mt-5 text-white '>

                 <li  onMouseEnter={() => setMenu(true)}
                  onMouseLeave={() => setMenu(false)}
                 className='mr-10 hover:cursor-pointer hover:text-[#4D5B27] relative'>Menu

                            {/* la partie du menu deroulant */}
                            <ul  onMouseEnter={() => setMenu(true)}
                            onMouseLeave={() => setMenu(false)}
                            className= {`w-50  bg-white cursor-pointer  font-bold absolute  shadow-md  top-full left-0 text-black text-[15px]
                            ${menu ? 'block' :'hidden'}`}>
                                
                            <li className='flex hover:bg-[#E8D8BE]'><img src={foutou} alt="" className='h-10 w-10'/>Foutou banane</li> <hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={atiéké} alt="" className='h-10 w-10'/>atiéké-poisson</li><hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={escagot} alt="" className='h-10 w-10'/>escargot sauter</li><hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={sauce} alt="" className='h-10 w-10'/>gbouagbouassou</li><hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={graine} alt="" className='h-10 w-10'/>graine</li><hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={pouletbraise} alt="" className='h-10 w-10'/>poulet braise</li><hr />
                            <li className='flex hover:bg-[#E8D8BE]'><img src={placali} alt="" className='h-10 w-10'/>placali sauce gombo</li><hr />
                        <li className='flex hover:bg-[#E8D8BE]'><img src={aloko} alt="" className='h-10 w-10'/>aloko-oeuf</li><hr />
                        </ul>
                 
              </li>

                {/* <li className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Menu</li> */}
                <li onClick = {()=>navigate('/Acceuil')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Acceuil</li>
                <li onClick = {()=>navigate('/Apropos')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>A propos</li>
                <li onClick = {()=>navigate('/')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'> Inscription</li>
                <li  onClick = {()=>navigate('/Formulaire')}className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>commandez</li>
             </ul>
             </div>
    </nav>

        {/* la partie main  */}
     <nav className=" flex justify-around mt-20 cursor-pointer">
            <img src={commande} alt="" className=" h-100  ml-30 rounded-2xl shadow-md" />
            <div className="mr-20 mt-10">
                <h1 className="font-bold text-3xl">Bienvenue sur <span className="text-[#E19E19]">timfood</span> </h1>
                <p className="mt-5 font-[italic] text-xl">
                     le goût authentique de l’Afrique, livré chez vous ! <br />
                Nous vous proposons une sélection de plats traditionnels ivoiriens et  <br />
                africains,préparés avec amour, dans le respect des recettes d’origine. <br />
                Attiéké, alloco, kedjenou sauce graine, riz gras...  <br />
                </p>
                <p className="mt-5 font-[italic] text-xl">Retrouvez toutes les saveurs de chez nous, où que vous soyez.</p>

                <p className="mt-5 font-[italic] text-xl">🥘  Des repas faits maison, avec des ingrédients frais et locaux. <br />
                 🛵  Commandez en ligne, faites-vous livrer rapidement, <br />
                    et régalez-vous sans bouger de chez vous ! <br />
                    L’Afrique dans votre assiette, en quelques clics.</p>
            </div>
     </nav>

     <nav className="flex justify-around mt-30  ">
            <div className=" ml-60 mt-10 cursor-pointer">
                <h1 className="text-3xl font-bold">Nos Menu</h1>
            <ul className=" text-3xl font-[italic]">
                <li>-Foutou-sauce graine</li>
                <li>-Atiéké-poisson</li>
                <li>-Gouagouassou</li>
                <li>-Escargot</li>
                <li>-Placali</li>
                <li>-Alloco</li>
                <li>-Claclo</li>
            </ul>
            </div>
        <img src={pouletbraise} alt="" className="h-100 rounded-2xl mr-20 shadow-md cursor-pointer" />
    </nav>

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

     
        
    </div>
}
export default Apropos