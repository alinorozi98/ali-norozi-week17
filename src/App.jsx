
import Header from "./component/Header"
import ContactContext from "./context/ContactContext"

function App() {
    return (
        <>
           <ContactContext>
             <Header />
           </ContactContext>
        </>
    )
}

export default App
