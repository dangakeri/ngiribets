import MoveBack from "../../components/MoveBack";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLogIn } from "../../hooks/useLogin";
import toast from "react-hot-toast";
import { useAppState } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { Smartphone, Fingerprint } from "lucide-react";
import { InputGroup, InputLeftAddon, Input } from "@chakra-ui/react";
import Footer from "../../components/profile/Footer";

function LoginPage() {
  const { dispatch } = useAppState();

  const { logInFn, isLoading } = useLogIn();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function submitData() {
    if (phone == "" || password == "") return;

    const data = { phone, password };

    logInFn(data, {
      onSuccess: (data) => {
        if (data?.user) {
          dispatch({ type: "createAccount", payload: data?.user });
          setPhone("");
          setPassword("");
          navigate("/");
        }
      },
      onError: (err) => {},
    });
  }
  return (
    <div className="bg-bgBody min-h-screen w-full overflow-x-auto">
      <MoveBack />
      <section className="bg-bgBody xs:py-2 lg:py24 lg:mb-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="relative max-w-md mx-auto md:mt-16">
            <div className="overflow-hidden bg-secondary rounded-md">
              <div className="flex justify-center items-center flex-col text-center my-6 gap-4">
                <h3 className="font-bold text-white text-2xl">Welcome</h3>
                <p className="text-base text-white font-light">
                  Bet smart. Play responsibly. 18+ only!
                </p>
              </div>
              <div className="px-4 pb-6 sm:px-8 sm:py-7">
                <form
                  action="#"
                  method="POST"
                  onSubmit={(e) => {
                    e.preventDefault();

                    submitData(e);
                  }}
                >
                  <div className="space-y-5">
                    <div>
                      <label
                        for=""
                        className="text-base font-medium text-white"
                      >
                        {" "}
                        Phone number{" "}
                      </label>
                      <div className="mt-2.5 relative text-gray-400 focus-within:text-gray-600">
                        <InputGroup>
                          <InputLeftAddon>+254</InputLeftAddon>
                          <Input
                            type="tel"
                            placeholder="phone number"
                            className="text-white"
                            onChange={(e) => {
                              let value = e.target.value.replace(/\D/g, "");
                              if (/^7/.test(value)) {
                                value = `0${value}`;
                              }
                              value = value.slice(0, 10);
                              setPhone(value);
                            }}
                          />
                        </InputGroup>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          for=""
                          className="text-base font-medium text-white"
                        >
                          {" "}
                          Password{" "}
                        </label>

                        <Link to={`/forgotpassword`}>
                          <a
                            href="#"
                            title=""
                            className="text-sm font-medium text-primary transition-all duration-200 hover:text-primary focus:text-primary hover:underline"
                          >
                            Forgot password?
                          </a>
                        </Link>
                      </div>
                      <div className="mt-2.5 relative text-gray-400 focus-within:text-gray-600">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <Fingerprint />
                        </div>

                        <input
                          type="passwor"
                          onChange={(e) => setPassword(e.target.value)}
                          name=""
                          id=""
                          placeholder="Enter your password"
                          className="block w-full py-2 pl-10 pr-4 text-sm text-black  transition-all duration-200 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-primary caret-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center w-full px-4 py-2 text-base font-semibold text-white transition-all duration-200 bg-primary border border-transparent rounded-md focus:outline-none hover:bg-primary focus:bg-primary"
                      >
                        {isLoading ? <Loader /> : "Login"}
                      </button>
                    </div>
                    <p className="text-sm text-white text-center">
                      By clicking login in this site, You can confirm that you
                      are over 18 years old and you have read and agree to the
                      <span className="underline cursor-pointer text-primary">
                        <Link to="/termsAndCondition">Terms of service</Link>
                      </span>
                    </p>
                    <div className="text-center">
                      <p className="text-base text-white">
                        Don’t have an account?
                        <Link to={`/register`}>
                          <a
                            href="#"
                            title=""
                            className="font-medium text-primary transition-all duration-200 hover:text-primary hover:underline"
                          >
                            Create account
                          </a>
                        </Link>
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default LoginPage;
