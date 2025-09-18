import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import WorldMap from './components/WorldMap';
import CovidTreemap from './components/CovidTreemap';
import CovidDistributedColumns from './components/CovidDistributedColumns';
import './App.css';

function App() {
  const [status, setStatus] = useState("Confirmed");
  const [data, setData] = useState(null);
  const location = useLocation();

  const statusFieldMap = {
    Confirmed: "Case",
    Recovered: "Recovered",
    Deaths: "Deaths"
  };

  useEffect(() => {
    if (location.pathname !== "/") return; // Không fetch nếu không ở route chính

    const field = statusFieldMap[status];
    const apiUrl = `https://localhost:7273/odata/TimeSeriesCovid19${status}Globals?$apply=groupby((CountryRegion),aggregate(${field} with max as Total))&$orderby=CountryRegion asc`;

    fetch(apiUrl)
      .then(res => res.json())
      .then(data => {
        const items = data.value ?? data;
        setData(items);
      })
      .catch(err => console.error('❌ API fetch error:', err));
  }, [status, location.pathname]);

  return (
    <>
      {/* Nav bar */}
      <nav className="flex gap-4 border-b mb-6 px-4 py-2">
        {["Confirmed", "Recovered", "Deaths"].map(tab => (
          <NavLink
            key={tab}
            to="/"
            onClick={() => setStatus(tab)}
            className={`px-3 py-1 font-semibold ${
              location.pathname === "/" && status === tab
                ? 'text-blue-600 border-b-2 border-blue-500'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </NavLink>
        ))}

        <NavLink
          to="/columns"
          className={`ml-auto px-3 py-1 font-semibold ${
            location.pathname === "/columns"
              ? "text-blue-600 border-b-2 border-blue-500"
              : "text-gray-500"
          }`}
        >
          Daily
        </NavLink>
      </nav>

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <section id="world-map" className="scroll-mt-28 mt-10 mb-10">
                <WorldMap key={status} rawData={data} status={status} />
              </section>

              <section id="covid-treemap" className="scroll-mt-28 mb-20">
                <CovidTreemap data={data} />
              </section>
            </>
          }
        />

        <Route
          path="/columns"
          element={
            <section id="covid-CovidDistributedColumns" className="scroll-mt-28 mb-20">
              <CovidDistributedColumns status={status} />
            </section>
          }
        />
      </Routes>
    </>
  );
}

export default App;
