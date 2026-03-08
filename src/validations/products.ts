import Joi from "joi";

export const createProductSchema = Joi.object({
    name: Joi.string().min(3).required().messages({
        "string.min": "Nama produk minimal 3 karakter",
        "any.required": "Nama produk wajib diisi",
    }),
    price: Joi.number().positive().required().messages({
        "number.positive": "Harga tidak boleh negatif atau nol",
        "any.required": "Harga wajib diisi",
    }),
    description: Joi.string().optional().allow(""),
    stock: Joi.number().integer().min(0).required().messages({
        "number.min": "Stok tidak boleh negatif",
        "any.required": "Stok wajib diisi",
    }),
});

export const updateProductSchema = Joi.object({
    name: Joi.string().min(3).optional().messages({
        "string.min": "Nama produk minimal 3 karakter",
    }),
    price: Joi.number().positive().optional().messages({
        "number.positive": "Harga tidak boleh negatif atau nol",
    }),
    description: Joi.string().optional().allow(""),
    stock: Joi.number().integer().min(0).optional().messages({
        "number.min": "Stok tidak boleh negatif",
    }),
});


