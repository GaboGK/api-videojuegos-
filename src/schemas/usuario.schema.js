import { z } from "zod";

export const registerUsuarioSchema = z.object({
    body: z.object({
        nombre: z.string({
            required_error: "El nombre es obligatorio",
            invalid_type_error: "El nombre del usuario debe ser un texto válido"
        })
            .trim()
            .min(1, "El nombre no puede estar vacío")
            .max(100, "El nombre no debe tener más de 100 caracteres"),

        email: z.string({
            required_error: "El correo es obligatorio",
            invalid_type_error: "El correo del usuario debe ser un texto válido"
        })
            .trim()
            .email("El correo debe ser un correo electrónico válido"),

        password: z.string({
            required_error: "La contraseña es obligatoria",
            invalid_type_error: "La contraseña del usuario debe ser un texto válido"
        })
            .trim()
            .min(8, "La contraseña debe tener al menos 8 caracteres")
            .max(100, "La contraseña no debe tener más de 100 caracteres")
    })
});

export const logearUsuarioSchema = z.object({
    body: z.object({
        email: z.string({ required_error: "El correo es obligatorio", invalid_type_error: "El correo del usuario debe ser un texto válido" }).trim().email("El correo debe ser un correo electrónico válido"),

        password: z.string({
            required_error: "La contraseña es obligatoria",
            invalid_type_error: "La contraseña del usuario debe ser un texto válido"
        })
            .trim()
            .min(8, "La contraseña debe tener al menos 8 caracteres")
            .max(100, "La contraseña no debe tener más de 100 caracteres")
    })
})