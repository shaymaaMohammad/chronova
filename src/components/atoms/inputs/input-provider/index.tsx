import type { InputProviderProps } from "../../../../types/input.types";
import Select from "../select";
import Textarea from "../textarea";

function InputProvider(props: InputProviderProps) {
  switch (props.type) {
    case "textarea":
      return <Textarea {...props} />;

    case "select":
      return <Select {...props} />;

    default:
      return null;
  }
}

export default InputProvider;
