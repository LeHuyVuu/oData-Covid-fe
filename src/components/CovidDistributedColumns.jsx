import { useEffect, useState } from "react";
import ApexChart from "react-apexcharts";

const colorMap = {
  Confirmed: ["#E2DFFB", "#C4B5FD", "#A78BFA", "#7C3AED", "#5B21B6"],
  Recovered: ["#D1FAE5", "#6EE7B7", "#34D399", "#059669", "#047857"],
  Deaths: ["#FECACA", "#F87171", "#EF4444", "#DC2626", "#B91C1C"],
};

const fieldMap = {
  Confirmed: "Case",
  Recovered: "Recovered",
  Deaths: "Deaths",
};

function CovidDistributedColumns({ status = "Confirmed" }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const field = fieldMap[status];

  useEffect(() => {
    const apiUrl = `https://localhost:7273/odata/ColumnChartData?$apply=groupby((CountryRegion),aggregate(${field} with max as Total))&$orderby=Total desc&$top=10`;

    setLoading(true);
    fetch(apiUrl)
      .then((res) => res.json())
      .then((result) => {
        const items = result.value ?? result;
        setData(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Column chart API error:", err);
        setLoading(false);
      });
  }, [status]);

  if (loading) {
    return <p className="text-gray-500 text-center">Loading column chart...</p>;
  }

  const labels = data.map((item) => item.CountryRegion);
  const values = data.map((item) => item.Total);

  const options = {
    chart: {
      type: "bar",
      height: 400,
    },
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 4,
        columnWidth: "55%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    xaxis: {
      categories: labels,
      labels: {
        rotate: -45,
      },
    },
    yaxis: {
      labels: {
        formatter: (val) => val.toLocaleString(),
      },
      title: {
        text: `Total Daily`,
      },
    },
    colors: colorMap[status],
    tooltip: {
      y: {
        formatter: (val) => val.toLocaleString(),
      },
    },
  };

  const series = [
    {
      name: status,
      data: values,
    },
  ];

  return (
    <div style={{ width: "1000px", maxWidth: "1000px", margin: "auto" }}>
      <ApexChart options={options} series={series} type="bar" height={450} />
    </div>
  );
}

export default CovidDistributedColumns;
