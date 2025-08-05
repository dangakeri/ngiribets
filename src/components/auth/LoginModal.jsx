/* eslint-disable react/no-unescaped-entities */
import { Modal } from "antd";

import { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";
import { useLogIn } from "../../hooks/useLogin";

import { useAppState } from "../../context/AuthContext";
import Loader from "../Loader";
import { InputGroup, InputLeftAddon, Input } from "@chakra-ui/react";
import { Fingerprint } from "lucide-react";

LoginModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onOk: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  showRegisterModal: PropTypes.func.isRequired,
};

function LoginModal({ open, onOk, onCancel, showRegisterModal }) {
  const { dispatch } = useAppState();

  const { logInFn, isLoading } = useLogIn();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  async function submitData() {
    if (phone == "" || password == "") return;

    const data = { phone, password };

    logInFn(data, {
      onSuccess: (data) => {
        if (data?.user) {
          dispatch({ type: "createAccount", payload: data?.user });

          localStorage.setItem("user", JSON.stringify(data?.user));
          setPhone("");
          setPassword("");
          onCancel();
        }
      },
      onError: (err) => {},
    });
  }

  return (
    <Modal
      className="custom-modal text-white"
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      style={{ top: 20 }}
      centered={false}
      title="Login Here"
      footer={null}
    >
      <form
        className=" h-full p-0 m-0 text-black"
        onSubmit={(e) => {
          e.preventDefault();
          submitData(e);
        }}
      >
        <p className="text-white pb-2 mt-10">Phone Number</p>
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
        <p className="text-white pt-6 pb-2">Password</p>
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
        <Link to="/forgotpassword">
          <p className="text-primary cursor-pointer my-6 underline">
            Forgot Password
          </p>
        </Link>

        <button
          className="w-full py-3 rounded-md mb-6 bg-primary text-white"
          type="submit"
        >
          {isLoading ? <Loader /> : "Login"}
        </button>
        <p className="text-sm text-center text-white">
          By clicking login in this site, You can confirm that you are over 18
          years old and you have read and agree to the
          <span className="underline cursor-pointer text-primary">
            <Link to="/termsAndCondition">Terms of service</Link>
          </span>
        </p>
        <p className="text-white text-center my-6">
          Don't have an account?
          <span
            className="underline text-primary cursor-pointer"
            onClick={() => showRegisterModal()}
          >
            Create Account?
          </span>
        </p>
      </form>
    </Modal>
  );
}

export default LoginModal;
