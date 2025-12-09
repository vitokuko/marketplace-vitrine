import './App.css'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MerchantForm from './pages/MerchantForm'
import Layout from './components/Layout'

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/formulaire" element={<MerchantForm />} />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
