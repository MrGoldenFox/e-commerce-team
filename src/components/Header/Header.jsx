import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
	return (
		<header>
			{/* ЦЕ ЯК ЮЗАТИ ЛIНКИ */}
			<Link to={'/'}>Home</Link>
			<Link to={'/store'}>Store</Link>
			<Link to={'/contact'}>Contact</Link>
			{/* КОДИТИ ТУЙ!!! */}
		</header>
	)
}
