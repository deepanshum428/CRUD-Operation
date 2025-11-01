import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const initialData = {
    name: "",
    email: "",
  };
  const [formData, setFormData] = useState({ ...initialData });
  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SubmitClicked");
    axios
      .post("https://69039a93d0f10a340b250da4.mockapi.io/crud-operation/CRUD", {
        formData,
      })
      .then(() => {
        navigate("/read");
      });
  };

  return (
    <>
      <h1>Create</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="form-control"
            name="name"
            value={formData.name}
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
            placeholder="Enter email"
            className="form-control"
            value={formData.email}
            onChange={handleInput}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}

export default Create;
