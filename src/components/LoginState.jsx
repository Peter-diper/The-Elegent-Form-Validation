import { useRef } from "react";
import Input from "./Input";
import {
  hasMinLength,
  isEmail,
  isEqualsToOtherValue,
  isNotEmpty,
} from "../util/validation.js";
import { useInput } from "../hooks/useInput.js";

export default function Login() {
  const {
    handleInputBlur: handelEmailBlur,
    handleInputChange: handelEmailChange,
    value: emailValue,
    hasError: emailHasError,
  } = useInput("", (value) => isEmail(value) && isNotEmpty(value));

  const {
    value: passwordValue,
    handleInputBlur: handlePasswordBlur,
    handleInputChange: handlePasswordChange,
    hasError: passwordHasError,
  } = useInput("", (value) => hasMinLength(value, 6));

  function handleSubmit(e) {
    e.preventDefault();
    if (emailHasError || passwordHasError) {
      return;
    }
    console.log("sending https req...");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          id={"email"}
          type={"email"}
          label={"Email"}
          name={"email"}
          error={emailHasError && "please enter a valid email!!"}
          onChange={(e) => handelEmailChange(e.target.value)}
          value={emailValue}
          onBlur={handelEmailBlur}
        />

        <Input
          id={"password"}
          type={"password"}
          label={"Password"}
          name={"password"}
          error={passwordHasError && "please enter a valid password!!"}
          onChange={(e) => handlePasswordChange(e.target.value)}
          onBlur={handlePasswordBlur}
          value={passwordValue}
        />
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
