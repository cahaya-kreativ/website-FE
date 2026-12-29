import { CookiesKeys, CookieStorage } from "../../../../utils/cookie";
import { reduxLoginUser } from "../../../../services/user/auth/loginUser";
import {
  setIsLoggedIn,
  setToken,
  setUser,
} from "../../../reducer/user/auth/loginSlice";
import { showErrorToast } from "../../../../helper/ToastHelper";
import { loginAdminAction } from "../../admin/auth/loginAdminAction";

// Pesan backend saat akun mitra mencoba login sebagai pelanggan
const STAFF_ACCOUNT = "Access denied. Only role user can log in.";

export const loginAction = (input) => async (dispatch) => {
  return reduxLoginUser(input)
    .then((result) => {
      CookieStorage.set(CookiesKeys.AuthToken, result.data.data.token);
      dispatch(setToken(result.data.data.token));
      dispatch(setIsLoggedIn(true));
      dispatch(setUser(result.data.data));
      // console.log("user kan ini:", result.data.data)
      return "user";
    })
    .catch(async (err) => {
      // Akun mitra: lanjutkan lewat login admin dengan isian yang sama
      if (err.response?.data?.message === STAFF_ACCOUNT) {
        const isAdmin = await dispatch(loginAdminAction(input));
        if (!isAdmin) return;
        CookieStorage.remove(CookiesKeys.AuthToken);
        dispatch(setToken(null));
        dispatch(setIsLoggedIn(false));
        dispatch(setUser(null));
        return "staff";
      }
      if (err.response) {
        if (err.response.status >= 400 && err.response.status <= 500) {
          showErrorToast(err.response.data.message);
        } else {
          console.error("unexpected Error", err);
        }
      }
    });
};
