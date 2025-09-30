import React from "react";

interface InputProps {
  name: string;
  label: string;
  placeholder?: string;
  errorMessage?: string;
  value?: string | number | readonly string[] | undefined;
  onChange?: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
  type?: string;
  readOnly?: boolean;
  textarea?: boolean;
}

const Input = ({
  name,
  label,
  placeholder,
  errorMessage,
  value,
  onChange,
  type,
  readOnly,
  textarea,
}: InputProps) => {
  return (
    <label
      htmlFor={label}
      className="font-semibold text-base flex flex-col gap-1 w-full"
    >
      {name}
      {textarea ? (
        <textarea
          className="h-[5em] rounded-md outline-0 border-primary border-[1.1px] p-2 placeholder:text-primaryText01 font-normal text-primaryText02"
          placeholder={placeholder}
          name={label}
          value={value}
          onChange={onChange}
        />
      ) : (
        <input
          className="h-[2em] rounded-md outline-0 border-primary border-[1.1px] p-2 placeholder:text-primaryText01 font-normal text-primaryText02 w-full"
          name={label}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={type}
          readOnly={readOnly}
        />
      )}

      <span className="text-red-500 text-sm">{errorMessage}</span>
    </label>
  );
};

export default Input;
