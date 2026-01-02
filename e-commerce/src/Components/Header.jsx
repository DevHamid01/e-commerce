import React from 'react'

const Header = () => {
  return (
    <header className='header' role='banner'>
        <nav className='side-click' aria-label='Primary'>
                 <span role='link' tabIndex={0}>Shop</span>
                <span role='link' tabIndex={0}>Journal</span>
                <span role='link' tabIndex={0}>About</span>
        </nav>
        <section>
            <div className="logo" aria-hidden='false'>
                <h3>Dev Hamid</h3>
            </div>
        </section>
         <nav className='side-click' aria-label='Account'>
                 <span role='link' tabIndex={0}>Account</span>
                <span role='link' tabIndex={0}>Waitlist</span>
                <span className='bag' role='link' tabIndex={0} aria-label='Shopping cart'>Bag <span className='badge' aria-hidden='true'>0</span></span>
        </nav>
    </header>
  )
}

export default Header