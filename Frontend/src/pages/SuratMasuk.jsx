import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import { IoAdd, IoPencil, IoTrash, IoCloudDownload, IoSearch } from "react-icons/io5";
import { toast } from 'react-toastify';

const SuratMasuk = () => {
    const [surat, setSurat] = useState([]);
    const [filteredSurat, setFilteredSurat] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [kategoriList, setKategoriList] = useState([]);
    const [modalActive, setModalActive] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [msg, setMsg] = useState("");
    const [currentId, setCurrentId] = useState("");

    const [nomorSurat, setNomorSurat] = useState("");
    const [pengirim, setPengirim] = useState("");
    const [tanggalSurat, setTanggalSurat] = useState("");
    const [perihal, setPerihal] = useState("");
    const [kategoriId, setKategoriId] = useState("");
    const [fileSurat, setFileSurat] = useState(null);

    useEffect(() => {
        getSurat();
        getKategori();
    }, []);

    useEffect(() => {
        // Filter logic
        const results = surat.filter(item =>
            item.nomor_surat.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.pengirim.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.perihal.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredSurat(results);
    }, [searchTerm, surat]);

    const getSurat = async () => {
        try {
            const response = await axios.get("http://localhost:5000/surat-masuk");
            setSurat(response.data);
            setFilteredSurat(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const getKategori = async () => {
        try {
            const response = await axios.get("http://localhost:5000/kategori");
            setKategoriList(response.data);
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
            setNomorSurat(data.nomor_surat);
            setPengirim(data.pengirim);
            setTanggalSurat(data.tanggal_surat);
            setPerihal(data.perihal);
            setKategoriId(data.kategori_id);
            setFileSurat(null); // Reset file input
        } else {
            setIsEdit(false);
            setNomorSurat("");
            setPengirim("");
            setTanggalSurat("");
            setPerihal("");
            setKategoriId("");
            setFileSurat(null);
        }
    };

    const closeModal = () => {
        setModalActive(false);
    };

    const loadFile = (e) => {
        const file = e.target.files[0];
        setFileSurat(file);
    };

    const saveSurat = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("nomor_surat", nomorSurat);
        formData.append("pengirim", pengirim);
        formData.append("tanggal_surat", tanggalSurat);
        formData.append("perihal", perihal);
        formData.append("kategori_id", kategoriId);
        if (fileSurat) formData.append("file_surat", fileSurat);

        try {
            if (isEdit) {
                await axios.patch(`http://localhost:5000/surat-masuk/${currentId}`, formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                });
            } else {
                await axios.post("http://localhost:5000/surat-masuk", formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                });
            }
            setModalActive(false);
            toast.success(isEdit ? "Surat berhasil diperbarui!" : "Surat berhasil disimpan!");
            getSurat();
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    const deleteSurat = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            try {
                await axios.delete(`http://localhost:5000/surat-masuk/${id}`);
                toast.success("Surat berhasil dihapus!");
                getSurat();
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
                        <h1 className="title is-4">Surat Masuk</h1>
                    </div>
                </div>

                <div className="box shadow-lg p-5" style={{ borderRadius: "12px", borderTop: "4px solid #00d1b2" }}>
                    <div className="columns mb-4">
                        <div className="column is-half">
                            <button onClick={() => openModal(null)} className="button is-primary shadow-md" style={{ borderRadius: "8px" }}>
                                <IoAdd /> <span>Tambah Surat</span>
                            </button>
                        </div>
                        <div className="column is-half">
                            <div className="field has-addons is-justify-content-flex-end">
                                <div className="control has-icons-left is-expanded" style={{ maxWidth: "300px" }}>
                                    <input
                                        className="input"
                                        type="text"
                                        placeholder="Cari surat..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{ borderRadius: "8px" }}
                                    />
                                    <span className="icon is-small is-left">
                                        <IoSearch />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="table-container">
                        <table className="table is-striped is-fullwidth is-hoverable">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Nomor Surat</th>
                                    <th>Pengirim</th>
                                    <th>Tanggal</th>
                                    <th>Kategori</th>
                                    <th>File</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSurat.length > 0 ? (
                                    filteredSurat.map((item, index) => (
                                        <tr key={item.uuid}>
                                            <td>{index + 1}</td>
                                            <td><strong className="has-text-primary">{item.nomor_surat}</strong></td>
                                            <td>{item.pengirim}</td>
                                            <td>{new Date(item.tanggal_surat).toLocaleDateString()}</td>
                                            <td><span className="tag is-primary is-light">{item.kategori_surat ? item.kategori_surat.nama_kategori : '-'}</span></td>
                                            <td>
                                                <a href={`http://localhost:5000/uploads/${item.file_surat}`} target="_blank" rel="noreferrer" className="button is-small is-primary is-outlined" style={{ borderRadius: "6px" }}>
                                                    <IoCloudDownload />
                                                </a>
                                            </td>
                                            <td>
                                                <div className="buttons are-small">
                                                    <button onClick={() => openModal(item)} className="button is-info is-light" style={{ borderRadius: "6px" }}>
                                                        <IoPencil />
                                                    </button>
                                                    <button onClick={() => deleteSurat(item.uuid)} className="button is-danger is-light" style={{ borderRadius: "6px" }}>
                                                        <IoTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="has-text-centered has-text-grey">Data tidak ditemukan</td>
                                    </tr>
                                )}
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
                        <p className="modal-card-title">{isEdit ? "Edit Surat" : "Tambah Surat"}</p>
                        <button className="delete" aria-label="close" onClick={closeModal}></button>
                    </header>
                    <section className="modal-card-body">
                        <form onSubmit={saveSurat}>
                            <p className="has-text-danger has-text-centered">{msg}</p>
                            <div className="field">
                                <label className="label">Nomor Surat</label>
                                <div className="control">
                                    <input type="text" className="input" value={nomorSurat} onChange={(e) => setNomorSurat(e.target.value)} placeholder="Nomor Surat" required />
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">Pengirim</label>
                                <div className="control">
                                    <input type="text" className="input" value={pengirim} onChange={(e) => setPengirim(e.target.value)} placeholder="Pengirim" required />
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">Tanggal Surat</label>
                                <div className="control">
                                    <input type="date" className="input" value={tanggalSurat} onChange={(e) => setTanggalSurat(e.target.value)} required />
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">Perihal</label>
                                <div className="control">
                                    <textarea className="textarea" value={perihal} onChange={(e) => setPerihal(e.target.value)} placeholder="Perihal" required></textarea>
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">Kategori</label>
                                <div className="control">
                                    <div className="select is-fullwidth">
                                        <select value={kategoriId} onChange={(e) => setKategoriId(e.target.value)} required>
                                            <option value="">Pilih Kategori</option>
                                            {kategoriList.map((cat) => (
                                                <option key={cat.id} value={cat.id}>{cat.nama_kategori}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="field">
                                <label className="label">File Surat</label>
                                <div className="control">
                                    <div className="file">
                                        <label className="file-label">
                                            <input className="file-input" type="file" onChange={loadFile} />
                                            <span className="file-cta">
                                                <span className="file-icon"><IoCloudDownload /></span>
                                                <span className="file-label">Choose a file…</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="field mt-5">
                                <button type="submit" className="button is-success is-fullwidth">{isEdit ? "Update" : "Simpan"}</button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </Layout>
    );
};

export default SuratMasuk;
