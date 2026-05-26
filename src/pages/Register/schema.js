import { z } from "zod";

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(2, "Username must be at least 2 characters long")
      .max(30, "Username too long"),

    email: z.string().trim().email("Invalid email format"),

    password: z.string().min(6, "Password must be at least 6 characters long"),

    confirmPassword: z.string().nonempty("Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
