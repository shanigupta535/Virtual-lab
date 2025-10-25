'use client'

export default function Navbar() {
  return (
    <header>
      <div className="logo">
        <div className="logo-icon">VL</div>
       
        <h1>  Virtual Lab</h1>
      </div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Experiments</a>
        <a href="#">Tutorials</a>
        <a href="#">Resources</a>
        <a href="#">About</a>
      </div>
    </header>
  )
}