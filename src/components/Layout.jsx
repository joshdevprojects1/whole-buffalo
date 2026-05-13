import { Outlet } from 'react-router-dom'
import Titlebar from './Titlebar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="app">
      <Titlebar />
      <main className="window">
        <Outlet />
        <Footer />
      </main>
    </div>
  )
}
