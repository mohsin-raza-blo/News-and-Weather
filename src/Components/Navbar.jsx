import React from 'react'
import Wraper from './Wraper'

const Navbar = () => {
    return (
        <Wraper>
            <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">Aghahi</a>
                </div>
                <div className="flex gap-2">
                    <input type="text" placeholder="Search" className="input w-24 md:w-auto" />
                </div>
            </div>
        </div>

        </Wraper>
        
    )
}

export default Navbar
