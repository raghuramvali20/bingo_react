import { post } from "../../../shared/apis/api";

const loginService = async (email, password) => {
  return post("/v1/auth/login", { email, password });
};

export default loginService;
