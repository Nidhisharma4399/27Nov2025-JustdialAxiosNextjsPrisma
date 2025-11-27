/*"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CitiesPage() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/cities")
      .then((res) => {
        console.log(res.data);
        setCities(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Cities Page</h1>
      <ul>
        {cities.map((city) => (
          <li key={city.id}>{city.name}</li>
        ))}
      </ul>
    </div>
  );
}*/

"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Bootstrap from "bootstrap/dist/css/bootstrap.min.css";

export default function CitiesPage() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/cities")
      .then((res) => {
        console.log(res.data);
        setCities(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">Cities List</h1>

      <table className="table table-striped table-bordered text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>City Name</th>
          </tr>
        </thead>

        <tbody>
          {cities.map((city) => (
            <tr key={city.id}>
              <td>{city.id}</td>
              <td>{city.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

