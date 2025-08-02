import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Contact from './pages/Contact/Contact'
import Home from './pages/Home/Home'
import Store from './pages/Store/Store'

function App() {
	return (
		<>
			<BrowserRouter>
				<Header />
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/store' element={<Store />} />
					<Route path='/contact' element={<Contact />} />
				</Routes>
				<Footer />
			</BrowserRouter>
		</>
	)
}

export default App
