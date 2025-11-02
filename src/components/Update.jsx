import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Update = (props) => {
  //   const [id, setId] = useState(0);
  //   const [name, setName] = useState("");
  //   const [email, setEmail] = useState("");
  const [data, setData] = useState({
    formData: {
      name: "",
      email: "",
    },
  });

  const navigate = useNavigate();

  useEffect(() => {
    const d = JSON.parse(localStorage.getItem("data") || "{}");

    setData(JSON.parse(localStorage.getItem("data") || "{}"));
    // setName(JSON.parse(localStorage.getItem("name") || "[]"));
    // setEmail(JSON.parse(localStorage.getItem("email") || "[]"));
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    // setName((prev) => ({ ...prev, [name]: value }));
    // setEmail((prev) => ({ ...prev, [name]: value }));
    setData((prev) => ({
      ...prev,
      formData: { ...prev.formData, [name]: value },
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("data", JSON.stringify(data));
    axios
      .put(
        `https://69039a93d0f10a340b250da4.mockapi.io/crud-operation/CRUD/${data.id}`,
        { formData: { name: data.formData.name, email: data.formData.email } }
      )
      .then(() => {
        navigate("/read");
      });
  };

  return (
    <>
      <h1>Update</h1>
      <form>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name {data.id}
          </label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={data.formData?.name || ""}
            onChange={handleInput}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            name="email"
            type="text"
            className="form-control"
            value={data.formData?.email || ""}
            onChange={handleInput}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          onClick={handleUpdate}
        >
          Submit
        </button>
      </form>
    </>
  );
};

export default Update;
