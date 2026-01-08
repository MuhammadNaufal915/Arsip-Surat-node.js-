import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { IoLogIn } from "react-icons/io5";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const Auth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg("");
    try {
      await axios.post("http://localhost:5000/login", {
        username: username,
        password: password,
      });
      navigate("/dashboard");
    } catch (error) {
      if (error.response) {
        setMsg(error.response.data.msg);
      } else {
        setMsg("Network Error: Pastikan Backend Berjalan (Port 5000)");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="hero is-fullheight">
      <div
        className="hero-body p-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="container is-fluid is-fullheight">
          <div className="columns is-vcentered is-fullheight">
            {/* Kolom Kiri Kosong (Spacer) */}
            <div className="column is-7 is-hidden-touch"></div>

            {/* Kolom Kanan (Form Login) */}
            <div className="column is-5 is-fullheight-mobile" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="box p-6" style={{ width: "80%", maxWidth: "400px", borderRadius: "12px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
                <div className="has-text-centered mb-5">
                  <h1 className="title is-3 has-text-primary">Arsip Surat</h1>
                  <p className="subtitle is-6">Silakan login untuk melanjutkan</p>
                </div>

                <form onSubmit={Auth}>
                  {msg && <div className="notification is-danger is-light is-size-7 p-2">{msg}</div>}

                  <div className="field">
                    <label className="label">Username</label>
                    <div className="control has-icons-left">
                      <input
                        type="text"
                        className="input is-medium is-rounded"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="admin"
                        required
                      />
                      <span className="icon is-small is-left">
                        <ion-icon name="person-outline"></ion-icon>
                        <i className="fas fa-user"></i>
                      </span>
                    </div>
                  </div>

                  <div className="field">
                    <label className="label">Password</label>
                    <div className="control has-icons-left">
                      <input
                        type="password"
                        className="input is-medium is-rounded"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="******"
                        required
                      />
                      <span className="icon is-small is-left">
                        <i className="fas fa-lock"></i>
                      </span>
                    </div>
                  </div>

                  <div className="field mt-5">
                    <button type="submit" className={`button is-primary is-medium is-fullwidth is-rounded ${isLoading ? "is-loading" : ""}`}>
                      <span className="icon mr-1"><IoLogIn /></span>
                      <span>Login</span>
                    </button>
                  </div>
                </form>
                <p className="has-text-grey-light is-size-7 has-text-centered mt-4">
                  &copy; 2024 Arsip Surat App
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
