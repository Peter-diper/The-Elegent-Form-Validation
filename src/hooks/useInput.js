import { useState } from "react";

export function useInput(defaultValue, validationFn) {
  const [enteredValue, setEnteredValue] = useState(defaultValue);
  const [isEdit, setIsEdit] = useState(false);

  const valueIsValid = validationFn(enteredValue);

  function handleInputChange(value) {
    setEnteredValue(value);
    setIsEdit(false);
  }

  function handleInputBlur() {
    setIsEdit(true);
  }

  return {
    value: enteredValue,
    handleInputChange,
    handleInputBlur,
    hasError: isEdit && !valueIsValid,
  };
}
