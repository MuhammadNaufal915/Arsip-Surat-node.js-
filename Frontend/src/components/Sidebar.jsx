import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoHome, IoLogOut, IoPricetag, IoMail, IoSend } from "react-icons/io5";
import axios from "axios";

const Sidebar = () => {
    const navigate = useNavigate();

    const logout = async () => {
        try {
            await axios.delete("http://localhost:5000/logout");
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div style={{ minHeight: "100vh", borderRight: "1px solid #e0e0e0" }}>
            <aside className="menu p-4">
                <p className="menu-label">General</p>
                <ul className="menu-list">
                    <li>
                        <NavLink to={"/dashboard"} className={({ isActive }) => (isActive ? "is-active" : "")}>
                            <span className="icon-text">
                                <span className="icon"><IoHome /></span>
                                <span>Dashboard</span>
                            </span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/kategori"} className={({ isActive }) => (isActive ? "is-active" : "")}>
                            <span className="icon-text">
                                <span className="icon"><IoPricetag /></span>
                                <span>Kategori Surat</span>
                            </span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/surat-masuk"} className={({ isActive }) => (isActive ? "is-active" : "")}>
                            <span className="icon-text">
                                <span className="icon"><IoMail /></span>
                                <span>Surat Masuk</span>
                            </span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/surat-keluar"} className={({ isActive }) => (isActive ? "is-active" : "")}>
                            <span className="icon-text">
                                <span className="icon"><IoSend /></span>
                                <span>Surat Keluar</span>
                            </span>
                        </NavLink>
                    </li>
                </ul>
                <p className="menu-label">Settings</p>
                <ul className="menu-list">
                    <li>
                        <a onClick={logout} className="has-text-danger" style={{ cursor: "pointer" }}>
                            <span className="icon-text">
                                <span className="icon"><IoLogOut /></span>
                                <span>Keluar</span>
                            </span>
                        </a>
                    </li>
                </ul>
            </aside>
        </div>
    );
};

export default Sidebar;
