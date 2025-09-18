import { useEffect, useState } from "react";
import ApexChart from "react-apexcharts";

const colorMap = {
  Confirmed: ["#C4B5FD", "#A78BFA", "#7C3AED"],
  Deaths: ["#FCA5A5", "#EF4444", "#B91C1C"],
  TotalTestResults: ["#6EE7B7", "#34D399", "#059669"],
};

const titleMap = {
  Confirmed: "Total Confirmed",
  Deaths: "Total Deaths",
  TotalTestResults: "Total Test Results",
};

const availableStatuses = ["Confirmed", "Deaths", "TotalTestResults"];

function CovidDistributedColumns() {
  const [status, setStatus] = useState("Confirmed");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = `https://localhost:7273/odata/Dailies?$select=ProvinceState,${status}`;

    setLoading(true);
    fetch(apiUrl)
      .then((res) => res.json())
      .then((result) => {
        const items = result.value ?? [];
        setData(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ API fetch error:", err);
        setLoading(false);
      });
  }, [status]);

  const labels = data.map((item) => item.ProvinceState);
  const values = data.map((item) => Number(item[status]) || 0);

  const options = {
    chart: {
      type: "bar",
      height: 400,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 4,
        columnWidth: "60%",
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
        style: {
          fontSize: "10px",
        },
      },
    },
    yaxis: {
      labels: {
        formatter: (val) => val.toLocaleString(),
      },
      title: {
        text: titleMap[status],
        style: {
          fontWeight: 600,
        },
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
    <div style={{ width: "1000px", maxWidth: "100%", margin: "auto" }}>
      {/* Tabs inside chart component */}
      <div className="flex  justify-end gap-4 border-b mb-6">
        {availableStatuses.map((tab) => (
          <button
            key={tab}
            onClick={() => setStatus(tab)}
            className={`px-4 py-2 font-semibold ${
              status === tab
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading chart...</p>
      ) : (
        <ApexChart options={options} series={series} type="bar" height={450} />
      )}
    </div>
  );
}

export default CovidDistributedColumns;
