import { useState } from "react";

export default function useFormValidation(initial = {}, rules = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  function validate(field, value) {
    const validators = rules[field] || [];
    for (const v of validators) {
      const msg = v(value, values);
      if (msg) return msg;
    }
    return "";
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  }

  function handleSubmit(onValid) {
    return (e) => {
      e.preventDefault();
      const nextErrors = {};
      for (const k of Object.keys(values)) {
        nextErrors[k] = validate(k, values[k]);
      }
      setErrors(nextErrors);
      const hasError = Object.values(nextErrors).some(Boolean);
      if (!hasError) onValid?.(values);
    };
  }

  return { values, setValues, errors, handleChange, handleSubmit };
}


