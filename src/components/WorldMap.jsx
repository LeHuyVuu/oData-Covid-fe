import { useMemo } from "react";
import { VectorMap } from "@react-jvectormap/core";
import { worldMill } from "@react-jvectormap/world";
import countriesLib from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";

countriesLib.registerLocale(enLocale);

const colorScale = ["#ffcfcfff", "#ff8c00ff"]
;

function WorldMap({ rawData }) {
  // Nếu chưa có dữ liệu
  if (!rawData || !Array.isArray(rawData)) {
    return <p>Loading map...</p>;
  }

  const values = useMemo(() => {
    return rawData.reduce((acc, cur) => {
      const isoCode = countriesLib.getAlpha2Code(cur.CountryRegion, "en");
      if (isoCode) {
        acc[isoCode] = cur.Total;
      } else {
        console.warn(`❗ Unknown country name: ${cur.CountryRegion}`);
      }
      return acc;
    }, {});
  }, [rawData]);

  const mapKey = useMemo(() => JSON.stringify(values), [values]);

  return (
    <div style={{ margin: "auto", width: "1000px", height: "500px" }}>
      <VectorMap
        key={mapKey} 
        map={worldMill}
        containerStyle={{
          width: "1000px",
          height: "600px",
        }}
        backgroundColor="#D8EEDF"
        series={{
          regions: [
            {
              scale: colorScale,
              values,
              min: 0,
              max:
                Object.values(values).length > 0
                  ? Math.max(...Object.values(values))
                  : 100,
            },
          ],
        }}
        onRegionTipShow={(event, label, code) => {
          const countryName = countriesLib.getName(code, "en") ?? code;
          return label.html(`
            <div style="background-color: black; border-radius: 6px; min-height: 50px; width: 150px; color: white; padding: 6px;">
              <p style="margin: 0;"><b>${countryName}</b></p>
              <p style="margin: 0;">${values[code] ?? "No data"}</p>
            </div>
          `);
        }}
      />
    </div>
  );
}

export default WorldMap;
