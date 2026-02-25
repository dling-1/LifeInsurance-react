import { useNavigate } from "react-router";
import useLogin from "../hooks/useLogin";
import { useForm } from "react-hook-form";
import { Alert } from "react-bootstrap";
export default function Login() {
// ログイン用カスタムフックの利用
const { login, isPending, apiError } = useLogin();
// リダイレクト用
const navigate = useNavigate();
// react-hook-form の設定
const { register, handleSubmit } = useForm({
defaultValues: {
loginId: "",
loginPass: ""
}
});
const submitHandler = async (data) => {
// data は、loginId, loginPass を含むオブジェクト
await login(data);
navigate("/items");
};
return (
<form onSubmit={handleSubmit(submitHandler)}>
{apiError && <Alert variant="danger">{apiError}</Alert>}
<div className="mb-3">
ログインID:
<input type="text" className="ms-3" {...register("loginId")} />
</div>
<div className="mb-3">
パスワード:
<input type="password" className="ms-3" {...register("loginPass")} />
</div>
<input type="submit" className="btn btn-primary" value="ログイン"
disabled={isPending} />
</form>
);
}