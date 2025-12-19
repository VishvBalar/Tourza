import { Routes, Route } from "react-router-dom";
import HomeNew from "../pages/HomeNew";
import Destinations from "../pages/Destinations";
import Destination from "../pages/Destination";
import TourDetail from "../pages/TourDetail";
import Enquiry from "../pages/Enquiry";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomeNew />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destination/:id" element={<Destination />} />
      <Route path="/tour/:id" element={<TourDetail />} />
      <Route path="/contact" element={<Enquiry />} />
    </Routes>
  );
}
