import React from 'react';
import ApexChart from 'react-apexcharts';

function CovidTreemap({ data }) {
  if (!data || !Array.isArray(data)) {
    return <p>Loading...</p>;
  }

  const items = data.value ?? data;

  // 👉 Tính tổng để tính phần trăm
  const totalValue = items.reduce((sum, item) => sum + item.Total, 0);

  // 👉 Tạo dữ liệu đã format và tính % từng nước
  const processedData = items
    .map(item => {
      const percent = ((item.Total / totalValue) * 100).toFixed(2);
      return {
        x: item.CountryRegion,        // Tên quốc gia (dùng làm ID)
        y: item.Total,                // Tổng số ca
        percent: parseFloat(percent),
        label: item.CountryRegion,   // Tên hiển thị
        formattedTotal: item.Total.toLocaleString(), // format số
      };
    })
    .sort((a, b) => b.y - a.y); // Sắp giảm dần

  const series = [
    {
      data: processedData,
    },
  ];

  const options = {
    chart: {
      type: 'treemap',
      height: 450,
    },
    title: {
      text: 'COVID-19 Statistics by Country',
      align: 'center',
    },
    tooltip: {
      y: {
        formatter: (val, { dataPointIndex, w }) => {
          const point = w.globals.initialSeries[0].data[dataPointIndex];
          return `\n${point.formattedTotal} \n${point.percent}%`;
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (_, { dataPointIndex, w }) {
        const point = w.globals.initialSeries[0].data[dataPointIndex];
        return `${point.label}\n${point.formattedTotal}\n${point.percent}%`;
      },
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
      },
    },
    plotOptions: {
      treemap: {
        enableShades: true,
        shadeIntensity: 0.5,
        distributed: true,
        useFillColorAsStroke: false,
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
