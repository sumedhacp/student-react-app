import React from 'react'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
    return (
        <div>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb9QSilrrkbiqBVPILF-YBWute-hFFw78zLhHahGukbA&s=10" style={{ width: '35px', height: '35px' }} alt="Logo" /></a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div class="navbar-nav">
                            <Link class="nav-link active" aria-current="page" to="/">Add Student</Link>
                            <Link class="nav-link" to="/search">Search Student</Link>
                            <Link class="nav-link" to="/delete">Delete Student</Link>
                            <Link class="nav-link" to="/view">View Student</Link>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavigationBar