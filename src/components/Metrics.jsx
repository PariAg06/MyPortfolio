
import React from "react";
import metrics from "./data/metrics.json";

const Metrics = () => {
  return (
    <div
      className="metrics"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div className="metrics-grid">
        {metrics.map((m, idx) => (
          <div className="metric-tile" key={idx}>
            <span className="num">{m.num}</span>
            <span className="label">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Metrics;
