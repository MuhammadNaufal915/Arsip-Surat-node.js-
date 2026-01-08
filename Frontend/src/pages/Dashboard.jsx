import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { IoMail, IoSend, IoPricetag, IoDocumentText } from "react-icons/io5";

const Dashboard = () => {
    const [name, setName] = useState("");
    const [counts, setCounts] = useState({
        masuk: 0,
        keluar: 0,
        kategori: 0
    });
    const [recentActivities, setRecentActivities] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getMe();
        getStats();
    }, []);

    const getMe = async () => {
        try {
            const response = await axios.get('http://localhost:5000/me');
            setName(response.data.username);
        } catch (error) {
            navigate("/");
        }
    }

    const getStats = async () => {
        try {
            const resMasuk = await axios.get('http://localhost:5000/surat-masuk');
            const resKeluar = await axios.get('http://localhost:5000/surat-keluar');
            const resKategori = await axios.get('http://localhost:5000/kategori');

            setCounts({
                masuk: resMasuk.data.length,
                keluar: resKeluar.data.length,
                kategori: resKategori.data.length
            });

            // Combine and sort for Recent Activities
            const masuk = resMasuk.data.map(item => ({ ...item, type: 'Surat Masuk', color: 'is-primary', date: item.tanggal_surat }));
            const keluar = resKeluar.data.map(item => ({ ...item, type: 'Surat Keluar', color: 'is-info', date: item.tanggal_surat }));
            const combined = [...masuk, ...keluar].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
            setRecentActivities(combined);

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <Layout>
            <div className="container mt-5">
                {/* Header Welcome */}
                <div className="level mb-5">
                    <div className="level-left">
                        <div>
                            <h1 className="title is-4">Dashboard</h1>
                            <h2 className="subtitle is-6 has-text-grey">
                                Selamat Datang kembali, <strong>{name}</strong>!
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="columns is-multiline">
                    <div className="column is-4">
                        <div className="box has-background-white has-text-grey-darker shadow-md" style={{ borderRadius: "12px", borderLeft: "5px solid #00d1b2" }}>
                            <div className="is-flex is-justify-content-space-between is-align-items-center">
                                <div>
                                    <p className="heading has-text-grey">Total Surat Masuk</p>
                                    <p className="title is-3 has-text-primary">{counts.masuk}</p>
                                </div>
                                <div className="icon-box has-background-primary-light p-3" style={{ borderRadius: "50%" }}>
                                    <IoMail size={30} className="has-text-primary" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="column is-4">
                        <div className="box has-background-white has-text-grey-darker shadow-md" style={{ borderRadius: "12px", borderLeft: "5px solid #3298dc" }}>
                            <div className="is-flex is-justify-content-space-between is-align-items-center">
                                <div>
                                    <p className="heading has-text-grey">Total Surat Keluar</p>
                                    <p className="title is-3 has-text-info">{counts.keluar}</p>
                                </div>
                                <div className="icon-box has-background-info-light p-3" style={{ borderRadius: "50%" }}>
                                    <IoSend size={30} className="has-text-info" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="column is-4">
                        <div className="box has-background-white has-text-grey-darker shadow-md" style={{ borderRadius: "12px", borderLeft: "5px solid #ffe08a" }}>
                            <div className="is-flex is-justify-content-space-between is-align-items-center">
                                <div>
                                    <p className="heading has-text-grey">Total Kategori</p>
                                    <p className="title is-3 has-text-warning-dark">{counts.kategori}</p>
                                </div>
                                <div className="icon-box has-background-warning-light p-3" style={{ borderRadius: "50%" }}>
                                    <IoPricetag size={30} className="has-text-warning-dark" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activities Table */}
                <div className="box mt-5 shadow-lg" style={{ borderRadius: "12px" }}>
                    <div className="is-flex is-justify-content-space-between is-align-items-center mb-4">
                        <h3 className="title is-5 mb-0">Recent Activities</h3>
                        <span className="tag is-light">5 Terakhir</span>
                    </div>
                    <div className="table-container">
                        <table className="table is-fullwidth is-hoverable is-striped">
                            <thead>
                                <tr>
                                    <th>Jenis</th>
                                    <th>Nomor Surat</th>
                                    <th>Perihal</th>
                                    <th>Tanggal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivities.length > 0 ? (
                                    recentActivities.map((item, index) => (
                                        <tr key={index}>
                                            <td>
                                                <span className={`tag ${item.color} is-light`}>{item.type}</span>
                                            </td>
                                            <td>{item.nomor_surat}</td>
                                            <td>{item.perihal}</td>
                                            <td>{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="has-text-centered has-text-grey">Belum ada aktivitas surat.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
