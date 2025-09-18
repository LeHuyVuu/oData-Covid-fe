import React from 'react';
import ApexChart from 'react-apexcharts';

function CovidTreemap({ data }) {
  if (!data || !Array.isArray(data)) {
    return <p>Loading...</p>;
  }

  const items = data.value ?? data;

  // 💡 Sort theo Total giảm dần
  const sortedData = items
    .map(item => ({
      x: item.CountryRegion,
      y: item.Total,
    }))
    .sort((a, b) => b.y - a.y);

  const series = [
    {
      data: sortedData,
    },
  ];

  const options = {
    chart: {
      type: 'treemap',
      height: 450,
    },
    title: {
      text: 'COVID-19 Confirmed by Country',
      align: 'center',
    },
    tooltip: {
      y: {
        formatter: (val) => `${val.toLocaleString()}`,
      },
    },
    plotOptions: {
      treemap: {
        enableShades: true,
        shadeIntensity: 0.5,
        distributed: true,
        useFillColorAsStroke: true,
      },
    },
    colors: [
      "#FECACA", "#FCD34D", "#A7F3D0", "#93C5FD",
      "#FBCFE8", "#FDBA74", "#DDD6FE", "#86EFAC",
      "#F9A8D4", "#67E8F9", "#FDE68A", "#C7D2FE"
    ],
  };

  return (
    <div>
      <ApexChart options={options} series={series} type="treemap" height={500} />
    </div>
  );
}

export default CovidTreemap;
