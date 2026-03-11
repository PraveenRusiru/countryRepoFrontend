import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/countries")
      .then((res) => setCountries(res.data));
  }, []);

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-4">
      <h2>Countries</h2>

      <input
        className="form-control mb-3"
        placeholder="Search country"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Flag</th>
            <th>Name</th>
            <th>Capital</th>
            <th>Region</th>
            <th>Population</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((c, index) => (
            <tr key={index} onClick={() => setSelected(c)}>
              <td>
                <img src={c.flag} width="40" />
              </td>

              <td>{c.name}</td>
              <td>{c.capital}</td>
              <td>{c.region}</td>
              <td>{c.population}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="modal show d-block">
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h4>{selected.name}</h4>
              <img src={selected.flag} width="120" />

              <p>
                <b>Capital:</b> {selected.capital}
              </p>
              <p>
                <b>Region:</b> {selected.region}
              </p>
              <p>
                <b>Population:</b> {selected.population}
              </p>

              <button
                className="btn btn-danger"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
