import { z } from 'zod';

const anioActual = new Date().getFullYear();

export const videojuegoBodySchema = z.object({
    body: z.object({
        nombreVideojuego: z.string({
            required_error: "El nombre es obligatorio",
            invalid_type_error: "El nombre del videojuego debe ser un texto válido"
        })
            .trim()
            .min(1, "El nombre no puede estar vacío")
            .max(100, "El nombre no debe tener más de 100 caracteres"),

        precioVideojuego: z.coerce.number({
            required_error: "El precio es obligatorio",
            invalid_type_error: "El precio debe ser un número válido"
        })
            .nonnegative("El precio no puede ser negativo"),

        anioVideojuego: z.coerce.number({
            required_error: "El año es obligatorio",
            invalid_type_error: "El año debe ser un número válido"
        })
            .int("El año debe ser un número entero")
            .min(1950, "El año debe ser posterior a 1950")
            .max(anioActual + 2, `El año debe estar entre 1950 y ${anioActual + 2}`),

        idDesarrollador: z.coerce.number({
            required_error: "El ID del desarrollador es obligatorio",
            invalid_type_error: "El ID del desarrollador debe ser un número válido"
        })
            .int("El ID del desarrollador debe ser un número entero")
            .positive("El ID del desarrollador debe ser un ID válido"),

        idGenero: z.coerce.number({
            required_error: "El ID del género es obligatorio",
            invalid_type_error: "El ID del género debe ser un número válido"
        })
            .int("El ID del género debe ser un número entero")
            .positive("El ID del género debe ser un ID válido"),

        plataformas: z.array(
            z.coerce.number({
                invalid_type_error: "Cada ID de plataforma debe ser un número válido"
            })
                .int()
                .positive("Todas las plataformas deben ser IDs válidos.")
            , {
                required_error: "El campo plataformas es obligatorio",
                invalid_type_error: "El formato de plataformas debe ser un arreglo"
            })
            .min(1, "Debe seleccionarse al menos una plataforma.")
    })
});

export const videojuegoParamSchema = z.object({
    params: z.object({
        id_videojuego: z.coerce.number({ invalid_type_error: "El ID debe ser un número" })
            .int()
            .positive("El ID debe ser un número entero positivo")
    })
});

export const videojuegoQuerySchema = z.object({
    query: z.object({
        page: z.coerce.number({
            invalid_type_error: "La página debe ser un número válido"
        })
            .int("La página debe ser un número entero")
            .positive("La página debe ser un número positivo (mayor a 0)")
            .default(1),

        limit: z.coerce.number({
            invalid_type_error: "El límite de resultados debe ser un número válido"
        })
            .int("El límite debe ser un número entero")
            .positive("El límite debe ser un número positivo (mayor a 0)")
            .default(10),


        nombre_videojuego: z.string().trim().min(1).optional(),

        precio_mayor_a: z.coerce.number().nonnegative().optional(),
        precio_menor_a: z.coerce.number().nonnegative().optional(),

        anio_videojuego: z.coerce.number().int().min(1950).optional(),

        nombre_desarrollador: z.string().trim().min(1).optional(),

        nombre_genero: z.string().trim().min(1).optional(),

        orden: z.enum([
            'nombre_videojuego_asc',
            'nombre_videojuego_desc',
            'precio_videojuego_asc',
            'precio_videojuego_desc',
            'anio_videojuego_asc',
            'anio_videojuego_desc',
            'nombre_desarrollador_asc',
            'nombre_desarrollador_desc'
        ]).optional()
    })
});

