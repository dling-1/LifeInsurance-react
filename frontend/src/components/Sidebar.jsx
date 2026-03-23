import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <nav className="col-2 border-end bg-white pt-3">
      <ul className="nav nav-pills flex-column gap-1 px-2">
        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/customers">
            顧客管理
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/products">
            商品管理
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/applications">
            申込管理
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/contracts">
            契約管理
          </Link>
        </li>
      </ul>
    </nav>
  );
}

 
