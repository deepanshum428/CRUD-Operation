import React, { useEffect, useState } from "react";
import axios from "axios";

const Read = (props) => {
  const [data, setData] = useState([]);

  function getData() {
    axios
      .get("https://69039a93d0f10a340b250da4.mockapi.io/crud-operation/CRUD")
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      });
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
          </tr>
        </thead>
        {data.map((data) => {
          return (
            <tbody key={data.id}>
              <tr>
                <th scope="row">{data.id}</th>
                <td>{data.name}</td>
                <td>{data.email}</td>
                <td>
                  <button className="btn-success">Edit</button>
                </td>
                <td>
                  <button className="btn-danger">Delete</button>
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </>
  );
};

export default Read;
