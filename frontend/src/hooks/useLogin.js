import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../api/authApi";
import { useSetAtom } from "jotai";
import loginUserAtom from "../atoms/loginUserAtom";
export default function useLogin() {
const queryClient = useQueryClient();
const setLoginUser = useSetAtom(loginUserAtom);
// onSuccess の第一引数は、mutationFn の戻り値（=login の戻り値）
// ログイン成功時は、ユーザー情報をキャッシュに保存する
const { mutateAsync, isPending, isError, error } = useMutation({
    mutationFn: login,
onSuccess: (user) => {
setLoginUser(user);
queryClient.setQueryData(["me"], user);
}
});
// エラーメッセージの設定
let apiError = "";
if (isError) {
     console.log(error);
apiError = "ログインに失敗しました（しばらく経ってから再度お試しください）";
if (error?.response?.status === 401) {
apiError = "ログインID またはパスワードが正しくありません";
}
}
return { login: mutateAsync, isPending, apiError };
}