import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import { Link } from "react-router-dom";
import { IoAdd, IoPencil, IoTrash } from "react-icons/io5";
import { toast } from 'react-toastify';

const KategoriSurat = () => {
    const [kategori, setKategori] = useState([]);
    const [modalActive, setModalActive] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [name, setName] = useState("");
    const [keterangan, setKeterangan] = useState("");
    const [currentId, setCurrentId] = useState("");
    const [msg, setMsg] = useState("");

    useEffect(() => {
        getKategori();
    }, []);

    const getKategori = async () => {
        try {
            const response = await axios.get("http://localhost:5000/kategori");
            setKategori(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const openModal = (data = null) => {
        setModalActive(true);
        setMsg("");
        if (data) {
            setIsEdit(true);
            setCurrentId(data.uuid);
            setName(data.nama_kategori);
            setKeterangan(data.keterangan || "");
        } else {
            setIsEdit(false);
            setName("");
            setKeterangan("");
        }
    };

    const closeModal = () => {
        setModalActive(false);
    };

    const saveKategori = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await axios.patch(`http://localhost:5000/kategori/${currentId}`, {
                    nama_kategori: name,
                    keterangan: keterangan,
                });
            } else {
                await axios.post("http://localhost:5000/kategori", {
                    nama_kategori: name,
                    keterangan: keterangan,
                });
            }
            setModalActive(false);
            toast.success(isEdit ? "Kategori berhasil diperbarui!" : "Kategori berhasil ditambahkan!");
            getKategori();
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    const deleteKategori = async (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            try {
                await axios.delete(`http://localhost:5000/kategori/${id}`);
                toast.success("Kategori berhasil dihapus!");
                getKategori();
            } catch (error) {
                console.log(error);
            }
        }
    };

    return (
        <Layout>
            <div className="container mt-5">
                <div className="level mb-5">
                    <div className="level-left">
                        <h1 className="title is-4">Kategori Surat</h1>
                    </div>
                    <div className="level-right">
                        <button onClick={() => openModal(null)} className="button shadow-md has-text-grey-dark" style={{ borderRadius: "8px", backgroundColor: "rgb(255, 224, 138)", borderColor: "transparent" }}>
                            <IoAdd /> <span>Tambah Baru</span>
                        </button>
                    </div>
                </div>

                <div className="box shadow-lg" style={{ borderRadius: "12px", borderTop: "4px solid rgb(255, 224, 138)" }}>
                    <div className="table-container">
                        <table className="table is-striped is-fullwidth is-hoverable">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Nama Kategori</th>
                                    <th>Keterangan</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {kategori.map((item, index) => (
                                    <tr key={item.uuid}>
                                        <td>{index + 1}</td>
                                        <td><strong style={{ color: "#946c00" }}>{item.nama_kategori}</strong></td>
                                        <td>{item.keterangan || "-"}</td>
                                        <td>
                                            <div className="buttons are-small">
                                                <button
                                                    onClick={() => openModal(item)}
                                                    className="button is-info is-light"
                                                    style={{ borderRadius: "6px" }}
                                                >
                                                    <IoPencil />
                                                </button>
                                                <button
                                                    onClick={() => deleteKategori(item.uuid)}
                                                    className="button is-danger is-light"
                                                    style={{ borderRadius: "6px" }}
                                                >
                                                    <IoTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <div className={`modal ${modalActive ? "is-active" : ""}`}>
                <div className="modal-background" onClick={closeModal}></div>
                <div className="modal-card">
                    <header className="modal-card-head">
                        <p className="modal-card-title">{isEdit ? "Edit Kategori" : "Tambah Kategori"}</p>
                        <button className="delete" aria-label="close" onClick={closeModal}></button>
                    </header>
                    <section className="modal-card-body">
                        <form onSubmit={saveKategori}>
                            <p className="has-text-danger has-text-centered">{msg}</p>
                            <div className="field">
                                <label className="label">Nama Kategori</label>
                                <div className="control">
                                    <input
                                        type="text"
                                        className="input"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Nama Kategori"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">Keterangan</label>
                                <div className="control">
                                    <textarea
                                        className="textarea"
                                        value={keterangan}
                                        onChange={(e) => setKeterangan(e.target.value)}
                                        placeholder="Keterangan"
                                    ></textarea>
                                </div>
                            </div>
                            <div className="field mt-5">
                                <button type="submit" className="button is-success is-fullwidth">
                                    {isEdit ? "Update" : "Simpan"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </Layout>
    );
};

export default KategoriSurat;
