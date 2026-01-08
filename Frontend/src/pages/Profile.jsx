import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import { toast } from "react-toastify";
import { IoPerson, IoSave, IoShieldCheckmark, IoCamera } from "react-icons/io5";

const Profile = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        getMe();
    }, []);

    const getMe = async () => {
        try {
            const response = await axios.get("http://localhost:5000/me");
            setUsername(response.data.username);
            setRole(response.data.role);
            if (response.data.url) {
                setPreview(response.data.url);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const loadImage = (e) => {
        const image = e.target.files[0];
        setFile(image);
        setPreview(URL.createObjectURL(image));
    };

    const updateProfile = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const formData = new FormData();
        formData.append("username", username);
        formData.append("password", password);
        if (file) {
            formData.append("file", file);
        }

        try {
            await axios.patch("http://localhost:5000/me", formData, {
                headers: {
                    "Content-type": "multipart/form-data",
                },
            });
            toast.success("Profil berhasil diperbarui!");
            setPassword("");
            // Refresh logic if needed or just keep current state
        } catch (error) {
            if (error.response) {
                toast.error(error.response.data.msg);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="container mt-5">
                <div className="columns is-centered">
                    <div className="column is-10">
                        <div className="columns">
                            {/* Profile Card Side */}
                            <div className="column is-4">
                                <div className="card">
                                    <div className="card-image has-text-centered has-background-primary p-5" style={{ position: 'relative' }}>
                                        <figure className="image is-128x128 is-inline-block mt-4" style={{ cursor: "pointer" }}>
                                            <img
                                                className="is-rounded has-border-white"
                                                src={preview ? preview : `https://ui-avatars.com/api/?name=${username}&background=fff&color=00d1b2&size=128`}
                                                alt="Profile"
                                                style={{ border: "4px solid white", objectFit: "cover", width: "128px", height: "128px" }}
                                                onClick={() => document.getElementById("fileInput").click()}
                                            />
                                            <div
                                                className="is-overlay is-flex is-align-items-center is-justify-content-center"
                                                style={{ backgroundColor: "rgba(0,0,0,0.3)", borderRadius: "50%", opacity: 0, transition: "opacity 0.3s" }}
                                                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                                                onClick={() => document.getElementById("fileInput").click()}
                                            >
                                                <IoCamera className="has-text-white is-size-3" />
                                            </div>
                                        </figure>
                                        <input
                                            type="file"
                                            id="fileInput"
                                            style={{ display: "none" }}
                                            onChange={loadImage}
                                        />
                                        <h3 className="title is-4 has-text-white mt-3">{username}</h3>
                                        <p className="subtitle is-6 has-text-white-ter">{role}</p>
                                    </div>
                                    <div className="card-content">
                                        <div className="content">
                                            <div className="level is-mobile mb-2">
                                                <div className="level-left">
                                                    <span className="icon has-text-primary mr-2"><IoShieldCheckmark /></span>
                                                    <strong>Role Access:</strong>
                                                </div>
                                                <div className="level-right">
                                                    <span className="tag is-primary is-light">{role}</span>
                                                </div>
                                            </div>
                                            <div className="level is-mobile">
                                                <div className="level-left">
                                                    <span className="icon has-text-primary mr-2"><IoPerson /></span>
                                                    <strong>Status:</strong>
                                                </div>
                                                <div className="level-right">
                                                    <span className="tag is-success is-light">Active</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Edit Form Side */}
                            <div className="column is-8">
                                <div className="card">
                                    <header className="card-header">
                                        <p className="card-header-title">
                                            <span className="icon has-text-primary mr-2"><IoPerson /></span>
                                            Edit Profile
                                        </p>
                                    </header>
                                    <div className="card-content">
                                        <form onSubmit={updateProfile}>
                                            <div className="field">
                                                <label className="label">Username</label>
                                                <div className="control has-icons-left">
                                                    <input
                                                        className="input"
                                                        type="text"
                                                        value={username}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        placeholder="Username"
                                                    />
                                                    <span className="icon is-small is-left">
                                                        <IoPerson />
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="field">
                                                <label className="label">Password Baru</label>
                                                <div className="control has-icons-left">
                                                    <input
                                                        className="input"
                                                        type="password"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        placeholder="Kosongkan jika tidak ingin mengganti"
                                                    />
                                                    <span className="icon is-small is-left">
                                                        <IoSave />
                                                    </span>
                                                </div>
                                                <p className="help is-info">Masukkan password baru hanya jika Anda ingin menggantinya.</p>
                                            </div>
                                            <div className="field">
                                                <label className="label">Upload Foto</label>
                                                <div className="control">
                                                    <div className="file has-name is-fullwidth">
                                                        <label className="file-label">
                                                            <input className="file-input" type="file" onChange={loadImage} />
                                                            <span className="file-cta">
                                                                <span className="file-icon"><IoCamera /></span>
                                                                <span className="file-label">Pilih Foto...</span>
                                                            </span>
                                                            <span className="file-name">
                                                                {file ? file.name : "Belum ada file dipilih"}
                                                            </span>
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="field is-grouped is-grouped-right">
                                                <div className="control">
                                                    <button type="submit" className={`button is-primary ${isLoading ? "is-loading" : ""}`}>
                                                        <span className="icon is-small mr-1"><IoSave /></span>
                                                        <span>Simpan Perubahan</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
