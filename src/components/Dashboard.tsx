import React from "react";
import {
  Responsive,
  useContainerWidth,
  type EventCallback,
} from "react-grid-layout";
import { DASHBOARD_LAYOUT } from "@/common/constants/listingconstants";

interface DashboardProps {
  onLayoutChange: EventCallback;
}

const Dashboard: React.FC<DashboardProps> = ({ onLayoutChange }) => {
  const { width, containerRef, mounted } = useContainerWidth();

  return (
    <div ref={containerRef}>
      {mounted && (
        <Responsive
          width={width}
          rowHeight={100}
          autoSize={true}
          onDragStop={onLayoutChange}
          onResizeStop={onLayoutChange}
          className="layout"
        >
          {DASHBOARD_LAYOUT.map((item) => (
            <div key={item.i} className="card bg-red-700" data-grid={item}>
              <span className="text">{item.i} ok</span>
            </div>
          ))}
        </Responsive>
      )}
    </div>
  );
};

export default Dashboard;
