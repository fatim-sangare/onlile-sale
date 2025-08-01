import logf from './assets/logf.jpg'
import bras from './assets/bras.jpg'
import escagot from './assets/escagot.jpeg'
import atiéké from './assets/atiéké.jpeg'
import foutou from './assets/foutou.jpeg'
import aloko from './assets/aloko.jpeg'
import placali from './assets/placali.jpeg'
import sauce from './assets/sauce.jpeg'
import graine from './assets/graine.jpeg'
import pouletbraise from './assets/pouletbraise.jpeg'
import {  useState,useEffect} from "react";
import { useNavigate } from "react-router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook,faInstagram,faWhatsapp,faTiktok,faGoogle } from '@fortawesome/free-brands-svg-icons'


function Acceuil() {

    const [message,setMessage]=useState(false);
    const [menu,setMenu]=useState(false);
     const navigate = useNavigate();


    useEffect(()=>{
        const timer=setTimeout(()=>{
            setMessage(true)
        },10000);
        return ()=> clearTimeout(timer)
    } ,[]);
     

    return<>
      <div className='bg-[#CDA377] h-520'>
        <nav className="bg-[#C37E03] h-16">
            <div className='flex justify-between'>
             <img src={logf} alt="" className=' w-26 h-16' />
             <ul  className='flex justify-between mr-40 text-xl mt-5 text-white '>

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
                <li onClick = {()=>navigate('/Acceuil')}  className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>Acceuil</li>
                <li  onClick = {()=>navigate('/Apropos')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>A propos</li>
                <li onClick = {()=>navigate('/')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'> Inscription</li>
                <li   onClick = {()=>navigate('/Formulaire')} className='mr-10 hover:cursor-pointer hover:text-[#4D5B27]'>commandez</li>
             </ul>
             </div>
        </nav>

     {/* la grande iamge d'acceuil */}
        <nav>
            <h1 className='text-3xl  absolute mt-10 ml-220 font-bold '>Nourriture vivifiante et <br /> bienveillante</h1>
            <img src={bras} alt="" className='m-auto mt-20 w-280 h-200 rounded-[20px]'  />
             <p className='bg-[#E8D8BE] w-70 h-25 text-xl rounded-xl ml-40 absolute inset-0 mt-200 px-5 hover:cursor-pointer shadow-md'>regalez-vous <br />avec la bonne cuisine de <br /> chez <span className='text-[#F73A00] font-bold'>timfood</span> </p>
        </nav>

        {/*  la partie du grand'p' du header*/}
        <p className='text-[30px] mt-10  text-center  '> <span className='font-bold text-[mixed]'>Favoris du Menu</span> <br />Notre menu offre une variété <br /> de sains et delicieus </p>

     {/* la partie des trois div contenant le menu */}
        <nav className='flex justify-around mt-20 '>
            <div className='bg-[#D9D9D9] h-100 ml-20 rounded-2xl shadow-md  hover:border border-white  '>
                <img src={escagot} alt=""   className='rounded-tl-2xl rounded-tr-2xl hover:cursor-pointer'/>
                <h1 className='mt-10 ml-10 text-2xl font-bold  '>escargot sauter</h1>
                <p className='mt-2 text-2xl font-[italic] ml-2'>A parti de 2500 fcfa le plat</p>
                <button type="button" onClick = {()=>navigate('/Formulaire')} className='ml-20 mt-15 bg-[#C37E03] h-10 w-30 text-white shadow-md  rounded-md hover:bg-[#4D5B27]'>commandez</button>
            </div>
                
            <div className='bg-[#D9D9D9] h-100 rounded-2xl shadow-md hover:border border-white  '>
                <img src={atiéké} alt="" className='rounded-tl-2xl rounded-tr-2xl hover:cursor-pointer' />
                <h1 className='mt-10 ml-2 text-2xl font-bold'>Atiéké-poisson</h1>
                <p className='mt-2 text-2xl font-[italic] ml-2'>A parti de 2000 fcfa le plat</p>
                <button type="button"  onClick = {()=>navigate('/Formulaire')} className='ml-20 mt-15 bg-[#C37E03] h-10 w-30 text-white shadow-md  rounded-md hover:bg-[#4D5B27]'>commandez</button>
            </div>

            <div className='bg-[#D9D9D9] h-100 w-75 mr-30 rounded-2xl shadow-md hover:border border-white   '>
                <img src={foutou} alt="" className='w-75 h-40 rounded-tl-2xl rounded-tr-2xl hover:cursor-pointer' />
                <h1 className='mt-10 ml-2 text-2xl font-bold'>Foutou-sauce-graine</h1>
                <p className='mt-2 text-2xl font-[italic]'>A parti de 2000 fcfa le plat</p>

                <button type="button"  onClick = {()=>navigate('/Formulaire')} className='ml-20 mt-20 bg-[#C37E03] h-10 w-30 text-white shadow-md  rounded-md hover:bg-[#4D5B27]'>commandez</button>
            </div>
            
        </nav>

    {/*la partie de la gra,de 'p' du footer  */}
        <div className='mt-50   text-center text-xl '>
         Faim de bon goût ? <span className='text-[#F73A00]'>timfood</span> est là pour satisfairetoutes vos envies !Des produits frais, des plats <br /> 
        prêts à savourer, des saveursvenues d’ici et d’ailleurs... tout ça livré chez vous en un <br />
            clin d’œil. Plus besoin de faire la queue :cliquez, commandez, dégustez 😋
        </div>


            {/* la partie des icon  */}
            <nav className=' mt-20  flex justify-center '>  
               <a href="https://www.instagram.com"  target="_blank" rel="noopener noreferrer"className='mr-20'><FontAwesomeIcon icon={faInstagram} size="2x" color='red ' className='hover:text-white'/></a> 
               <a href="https://www.facebook.com"  target="_blank"  rel="noopener noreferrer" className='mr-20'><FontAwesomeIcon icon={faFacebook} size="2x" color=' blue' className='hover:text-white' /></a> 
               <a href=""  target="_blank" rel="noopener noreferrer" className='mr-20'><FontAwesomeIcon icon={faWhatsapp} size="2x" color='green' className='hover:text-white'/></a> 
                <a href="https://www.tiktok.com"  target="_blank"rel="noopener noreferrer" className='mr-20' ><FontAwesomeIcon icon={faTiktok} size='2x' className='hover:text-white'/></a>
                <a href="https://www.google.com"  target="_blank" rel="noopener noreferrer" className='mr-20' ><FontAwesomeIcon icon={faGoogle} size='2x' color='red' className='hover:text-white' /></a>
         </nav>

    
    {/* Message en fond d'ecran apres 10s */}
    {message &&(

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-3xl font-bold mb-2">🎉 Bienvenue !</h2>
            <p className="text-lg">Bienvenue sur mon site <span className="text-[#F73A00] font-bold">TimFood</span> 🍽️</p>
            <button
              className="mt-4 px-4 py-2 bg-[#C37E03] text-white rounded hover:bg-[#4D5B27]"
              onClick={() => setMessage(false)}
            >
              Fermer
            </button>
             </div>
        </div>
      
    )}
            
      </div>
    </>
}export default Acceuil