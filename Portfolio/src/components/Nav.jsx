// Nav.jsx
function Nav() {
  return (
    <nav className="w-full bg-transparent flex items-center justify-between px-8 py-6 font-sans antialiased absolute z-50">
      <div className="flex items-center gap-2 text-white">
        <img src="../assets/icon.jpg" alt="logo" className="w-8 h-8 rounded-full" />
        <span>EKAMJOT</span>
      </div>

      <ul className="flex gap-8 text-gray-400 bg-neutral-300/20 hover:bg-neutral-300/30 px-4 py-2  rounded-3xl ">
        <li><a href="#home" className="hover:text-white">Home</a></li>
         <li><a href="#project" className="hover:text-white">Skills</a></li>
        <li><a href="#project" className="hover:text-white">Projects</a></li>
        <li><a href="#contact" className="hover:text-white">Contact</a></li>
      </ul>

      <button className="text-gray-400 hover:text-white bg-neutral-300/20 hover:bg-neutral-300/30 px-4 py-2 rounded-3xl">
        Resume
      </button>
    </nav>
  )
}
export default Nav