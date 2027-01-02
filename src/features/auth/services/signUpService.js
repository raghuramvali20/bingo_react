import { post } from "../../../shared/apis/api";

const signUpService = async (displayName, email, password) => {
  return post("/v1/auth/sign-up", { displayName, email, password });
};

export default signUpService;
