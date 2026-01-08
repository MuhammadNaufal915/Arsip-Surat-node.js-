import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Layout = ({ children }) => {
    return (
        <React.Fragment>
            <div className="columns mt-0" style={{ minHeight: "100vh" }}>
                <div className="column is-2 has-background-white" style={{ position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
                    <Sidebar />
                </div>
                <div className="column has-background-light p-0">
                    <Navbar />
                    <main className="p-5">
                        {children}
                    </main>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </React.Fragment>
    );
};

export default Layout;
