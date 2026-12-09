import type { ButtonHTMLAttributes } from "react";

import { ButtonStyles } from "./styles";
import type { ButtonVariant } from "./styles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

function Button({
  children,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <ButtonStyles $variant={variant} type={type} {...props}>
      {children}
    </ButtonStyles>
  );
}

export default Button;
