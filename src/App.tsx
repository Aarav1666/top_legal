import { useState } from 'react'
import './App.css'
import { Modal } from './components/modal/modal'

// parent
function App() {
  const [isShown, setIsShown] = useState(false)

  const handleClose = (isConfirmed: Boolean) => {
    try {

    } catch (error) {

    } finally {
      setIsShown(false);
    }
  }

  return (
    <div className='bg-gray-800 w-screen min-h-screen h-screen'>
      <Modal title={"Terms & Services"} isShown={isShown} confirmText={"Agree"} onClose={handleClose} persistent={true}/>
      <button onClick={() => setIsShown(true)}>
          Terms & Services
        </button>
    </div>
  )
}

export default App
