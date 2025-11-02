import './App.css'
import Home from './components/home'
import Faq from  './components/faq'
import Inscription from './components/inscription'
import Teaser from './components/teaser'
import Contact from './components/contact'

function App() {
  
  
  return (
    <section className='web-site'>
      <Home/>
      <Faq/>
      <Inscription/>
      <Teaser/>
      <Contact/>
    </section>
  )
}
 
export default App
