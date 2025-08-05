import { Modal, Button } from "antd";
import { useRegister } from "../../hooks/useRegister";
import { useState } from "react";

import { useAppState } from "../../context/AuthContext";
import Loader from "../Loader";
import { InputGroup, InputLeftAddon, Input } from "@chakra-ui/react";
import { Fingerprint } from "lucide-react";
import { Link } from "react-router";
function RegisterModal({ open, onOk, onCancel, showLoginForm }) {
  const { registerFn, isLoading } = useRegister();
  const { dispatch } = useAppState();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  async function submitData() {
    if (phone == "" || password == "") return;

    const data = { phone, password };

    registerFn(data, {
      onSuccess: (data) => {
        if (data?.user) {
          dispatch({ type: "createAccount", payload: data?.user });

          localStorage.setItem("user", JSON.stringify(data?.user));
          setPhone("");
          setPassword("");
          onCancel();
        }
      },
    });
  }

  return (
    <Modal
      className="custom-modal text-white"
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      title="Register Here"
      footer={null}
      style={{ top: 20 }}
      centered={false}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitData(e);
        }}
        className=" h-full p-0 m-0 text-black"
      >
        <p className="text-white pb-2 mt-10">Phone Number</p>
        <InputGroup>
          <InputLeftAddon style={{ color: "#000" }}>+254</InputLeftAddon>
          <Input
            type="tel"
            className="text-white"
            placeholder="phone number"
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
        <p className="text-white mt-2">
          Your Mpesa-number - winnings will be sent here{" "}
        </p>
        <p className="text-white pt-6 pb-2">Password</p>
        <div className="mt-2.5 relative text-gray-400 focus-within:text-white">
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

        <button
          className="w-full py-3 rounded-md my-6 bg-primary text-black"
          type="submit"
        >
          {isLoading ? <Loader /> : "Register"}
        </button>
        <p className="text-sm text-center text-white">
          By clicking register in this site, You can confirm that you are over
          18 years old and you have read and agree to the
          <span className="underline cursor-pointer text-primary">
            <Link to="/termsAndCondition">Terms of service</Link>
          </span>
        </p>
        <p className="text-white text-center my-6 ">
          Already have an account?{" "}
          <span
            className="underline cursor-pointer text-primary"
            onClick={() => showLoginForm()}
          >
            Log In?
          </span>
        </p>
      </form>
    </Modal>
  );
}

export default RegisterModal;
