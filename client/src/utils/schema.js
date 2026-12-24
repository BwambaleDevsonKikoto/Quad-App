import Joi from "joi";
const passwords = {
  password: Joi.string()
    .min(8)
    .max(64)
    .pattern(/[a-z]/, "lowercase letter")
    .pattern(/[A-Z]/, "uppercase letter")
    .pattern(/[0-9]/, "number")
    .pattern(/[!@#$%^&*(),.?":{}|<>]/, "special character")
    .required()
    .messages({
      "string.min": "Password must be at least 8 characters long.",
      "string.max": "Password cannot exceed 64 characters.",
      "string.pattern.name": "Password must contain at least one {#name}.",
      "string.empty": "Password is required.",
    }),
  passwordConfirm: Joi.string().valid(Joi.ref("password")).required().messages({
    "any.only": "Passwords do not match.",
    "string.empty": "Please confirm your password.",
  }),
};
export const passSchema = Joi.object({
  ...passwords,
});

export const userRegSchema = Joi.object({
  userName: Joi.string()
    .trim()
    .pattern(/^[\p{L}]+(?:['-][\p{L}]+)* [\p{L}]+(?:['-][\p{L}]+)*$/u)
    .required()
    .messages({
      "string.pattern.base":
        "Please enter your first and last name separated by a single space.",
      "string.empty": "Full name is required.",
    }),
  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.email": "Please enter a valid email address.",
      "string.empty": "Email is required.",
    }),
  ...passwords,
});

export const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.email": "Please enter a valid email address.",
      "string.empty": "Email is required.",
    }),

  password: Joi.string().required().messages({
    "string.empty": "Password is required.",
  }),
});

export function validateForm(schema, data) {
  const { error, value } = schema.validate(data, { abortEarly: false });

  if (!error) {
    return { isValid: true, errors: [], value };
  }

  const errors = [];
  error.details.forEach((detail) => {
    const field = detail.path[0];

    if (!errors[field]) {
      errors.push(detail.message);
    }
  });

  return { isValid: false, errors, value: null };
}
