
import './App.css'
    import { Routes , Route } from 'react-router-dom';
import Home from './Components/pages/Home';
import Routlayouts from './Components/layouts/Routlayouts';
import About from './Components/pages/About';
import Loning from './Components/pages/Loning';
import SingUP from './Components/pages/SingUP';
import ToDo from './Components/pages/ToDo';


function App() {
  

  return (
    <>
      <Routes>
   

       <Route path="/" element={<Routlayouts/>}> 
         <Route path='/' element={<Home/>} />
         <Route path='/about' element={<About/>} />
         <Route path='/loging' element={<Loning/>} />
         <Route path='/singup' element={<SingUP/>} />
         <Route path='/todo' element={<ToDo/>} />
         
         
         
         
       </Route>
   
        </Routes>
    </>
  )
}

export default App
