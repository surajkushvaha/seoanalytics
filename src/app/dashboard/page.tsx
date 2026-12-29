"use client";
import Dashboard from "@/components/Dashboard";
import type { Layout, LayoutItem } from "react-grid-layout";

const DashboardPage = () => {
  function changeHandler(layout: Layout, oldItem: LayoutItem | null, newItem: LayoutItem | null) {
    console.log(oldItem, newItem,layout);

  }
  return <Dashboard onLayoutChange={changeHandler} />;
};
export default DashboardPage;
