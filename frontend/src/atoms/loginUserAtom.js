import { atomWithStorage } from "jotai/utils";

const loginUserAtom = atomWithStorage("loginUser", null);

export default loginUserAtom;
