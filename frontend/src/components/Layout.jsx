import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import CustomerList from "../pages/Customer/CustomerList";


export default function Layout() {
  return (
    <div className="d-flex flex-column vh-100 bg-light">
      <Header />

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          <Sidebar />

          <main className="col-10 pt-4 px-4 bg-light">
            <Outlet />
           
          </main>
        </div>
      </div>
    </div>
  );
}


