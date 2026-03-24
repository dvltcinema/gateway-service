import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { SendOtpRequest } from "../../modules/auth/dto";

@ValidatorConstraint({ name: "IdentifierValidator", async: false })
export class IdentifierValidator implements ValidatorConstraintInterface {
  private readonly emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  private readonly phoneRegex = /^\+?[0-9]{7,15}$/;

  validate(value: string, args: ValidationArguments): boolean {
    const obj = args.object as SendOtpRequest;
    if (obj.type === "email") {
      return (this.emailRegex.test(value))
    } else if (obj.type === "phone") {
      return (this.phoneRegex.test(value))
    }
    return false;
  }

  defaultMessage?(args: ValidationArguments): string {
    const obj = args.object as SendOtpRequest;
    if (obj.type === "email") {
      return "Identifier must be a valid email!";
    } else if (obj.type === "phone") {
      return "Phone must be a valid phone!";
    }
    return "Invalid identifier!";
  }

}
