import { useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import loginUserAtom from "../atoms/loginUserAtom";

export default function Header() {
  const navigate = useNavigate();

   const [staff, setStaff] = useAtom(loginUserAtom);
  const logout = () => {
    localStorage.removeItem("loginUser");
    setStaff(null);
    navigate("/");
  };
 

  return (
    <header className="navbar navbar-dark bg-primary px-4">
      <span className="navbar-brand">生命保険管理システム</span>

      <div className="ms-auto d-flex align-items-center gap-3">
        {staff && (
          <span className="badge bg-white text-primary fs-6">
            {staff.staffName}
          </span>
        )}

        <button className="btn btn-outline-light btn-sm" onClick={logout}>
          ログアウト
        </button>
      </div>
    </header>
  );
}


