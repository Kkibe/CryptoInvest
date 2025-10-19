import React from 'react'
import './Sidebar.scss';
import { NavLink } from 'react-router-dom';

function Sidebar() {
    const links = [
        {
            id: 1,
            title: "Dashboard",
            icon: "fa-home",
            path: "/"
        },
        {
            id: 2,
            title: "Profile",
            icon: "fa-user",
            path: "/profile"
        },
        {
            id: 3,
            title: "Deposit",
            icon: "fa-credit-card",
            path: "/deposit"
        },
        {
            id: 4,
            title: "Withdraw",
            icon: "fa-wallet",
            path: "/withdraw"
        },
        {
            id: 5,
            title: "History",
            icon: "fa-history",
            path: "/history"
        },
        {
            id: 6,
            title: "Logout",
            icon: "fa-sign-out-alt",
            path: "/login"
        },
        /*{
            id: 6,
            title: "Settings",
            icon: "fa-cog",
            path: "/settings"
        }*/
    ]
    return (
        <div className="sidebar">
            <div className="logo">
                <div className="logo-icon"><i className="fas fa-chart-line"></i></div>
                <div className="logo-text">CryptoVest</div>
                {/*<div class="logo-icon"><i class="fas fa-coins"></i></div>
				<div class="logo-text">CryptoWealth</div>*/}
            </div>

            <ul className="nav-links">
                {
                    links.map(link => {
                        return (
                            <li className="nav-item" key={link.id}>
                                <NavLink to={link.path} className="nav-link" data-page={link.title.toLocaleLowerCase()}>
                                    <i className={`fas ${link.icon} nav-icon`}></i>
                                    <span>{link.title}</span>
                                </NavLink>
                            </li>
                        )
                    })
                }
            </ul>
    </div>
  )
}

export default Sidebar