import React, { useState, useEffect } from 'react';
import { IoNotifications } from "react-icons/io5";
import axios from 'axios';

const Navbar = () => {
    const [notificationCount, setNotificationCount] = useState(0);

    useEffect(() => {
        // Simple logic: Count letters created today as "New"
        // In real app, this would be "Unread" or similar
        const fetchNotifications = async () => {
            try {
                const response = await axios.get("http://localhost:5000/surat-masuk");
                const today = new Date().toISOString().slice(0, 10);

                // Filter surat yang masuk hari ini
                const newLetters = response.data.filter(surat =>
                    surat.createdAt && surat.createdAt.startsWith(today)
                );

                setNotificationCount(newLetters.length);
            } catch (error) {
                console.error(error);
            }
        };

        fetchNotifications();

        // Poll every 1 minute
        const interval = setInterval(fetchNotifications, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <nav className="navbar is-transparent p-4" role="navigation" aria-label="main navigation" style={{ borderBottom: '1px solid #f0f0f0' }}>
            <div className="navbar-brand">
                {/* Optional: Breadcrumbs or Page Title here */}
            </div>

            <div className="navbar-menu">
                <div className="navbar-end">
                    <div className="navbar-item">
                        <div className="dropdown is-hoverable is-right">
                            <div className="dropdown-trigger">
                                <button className="button is-white" aria-haspopup="true" aria-controls="dropdown-menu">
                                    <span className="icon is-medium has-text-grey">
                                        <IoNotifications size={24} />
                                    </span>
                                    {notificationCount > 0 && (
                                        <span className="tag is-danger is-rounded is-small" style={{ position: 'absolute', top: '0', right: '0' }}>
                                            {notificationCount}
                                        </span>
                                    )}
                                </button>
                            </div>
                            <div className="dropdown-menu" id="dropdown-menu" role="menu">
                                <div className="dropdown-content">
                                    <div className="dropdown-item">
                                        <p><strong>Notifikasi</strong></p>
                                    </div>
                                    <hr className="dropdown-divider" />
                                    <div className="dropdown-item">
                                        {notificationCount > 0 ? (
                                            <p>Ada {notificationCount} surat masuk baru hari ini.</p>
                                        ) : (
                                            <p className="has-text-grey">Tidak ada notifikasi baru.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="navbar-item">
                        <div className="buttons">
                            <a href="/profile" className="button is-light">
                                <strong>Profile</strong>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
