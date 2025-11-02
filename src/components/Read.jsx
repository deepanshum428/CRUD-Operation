import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Read = (props) => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  function getData() {
    axios
      .get("https://69039a93d0f10a340b250da4.mockapi.io/crud-operation/CRUD")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      });
  }

  function handleDelete(id) {
    console.log("ID is ", id);
    axios
      .delete(
        `https://69039a93d0f10a340b250da4.mockapi.io/crud-operation/CRUD/${id}`
      )
      .then(() => {
        getData();
      });
  }

  const setTolocalStorage = (data) => {
    localStorage.setItem("data", JSON.stringify(data));
    // localStorage.setItem("name", JSON.stringify(name));
    // localStorage.setItem("email", JSON.stringify(email));
    navigate("/update");
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <h1>Read</h1>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">SN</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Edit</th>
            <th scope="col">Update</th>
          </tr>
        </thead>
        {data.map((data) => {
          return (
            <tbody key={data.id}>
              <tr key={data.id}>
                <th scope="row">{data.id}</th>
                <td>{data.formData.name}</td>
                <td>{data.formData.email}</td>
                <td>
                  {/* <Link to={"/update"}> */}
                  <button
                    className="btn-success"
                    onClick={() =>
                      setTolocalStorage(
                        // data.id,
                        // data.formData.name,
                        // data.formData.email
                        data
                      )
                    }
                  >
                    Edit
                  </button>
                  {/* </Link> */}
                </td>
                <td>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(data.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          );
        })}
        <tbody>
          <tr>
            <td>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate("/")}
              >
                Add New
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default Read;
