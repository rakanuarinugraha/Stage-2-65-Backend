import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client";
import { registerSchema, loginSchema, resetPasswordSchema } from "../validations/auth";
import { AppError } from "../middlewares/errorHandler";
import { encrypt, decrypt } from "../utils/encryption";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

// USER
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) throw new AppError(error.message, 400);

        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        });

        res.status(201).json({ message: "User registered", data: user });
    } catch (error) { next(error); }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) throw new AppError(error.message, 400);

        const { email, password } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new AppError("Invalid credentials", 401);
        }

        const token = jwt.sign({ id: user.id, type: "USER" }, JWT_SECRET, { expiresIn: "1d" });
        const encryptedToken = encrypt(token); // Encrypt token sebelum dikirim
        res.status(200).json({ message: "Login success", token: encryptedToken });
    } catch (error) { next(error); }
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body;
        if (!email) throw new AppError("Email wajib diisi", 400);

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) throw new AppError("User tidak ditemukan", 404);

        const resetToken = jwt.sign({ id: user.id, type: "RESET" }, JWT_SECRET, { expiresIn: "15m" });
        const encryptedToken = encrypt(resetToken);

        res.status(200).json({ message: "Reset token berhasil dibuat", resetToken: encryptedToken });
    } catch (error) { next(error); }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = resetPasswordSchema.validate(req.body);
        if (error) throw new AppError(error.message, 400);

        const { resetToken, newPassword } = req.body;

        const decryptedToken = decrypt(resetToken);
        const decoded: any = jwt.verify(decryptedToken, JWT_SECRET);
        if (decoded.type !== "RESET") throw new AppError("Token tidak valid", 401);

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: { id: decoded.id },
            data: { password: hashedPassword }
        });

        res.status(200).json({ message: "Password berhasil direset" });
    } catch (error) { next(error); }
};

// SUPPLIER
export const registerSupplier = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) throw new AppError(error.message, 400);

        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const supplier = await prisma.supplier.create({
            data: { name, email, password: hashedPassword }
        });

        res.status(201).json({ message: "Supplier registered", data: { id: supplier.id, email: supplier.email } });
    } catch (error) { next(error); }
};

export const loginSupplier = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) throw new AppError(error.message, 400);

        const { email, password } = req.body;
        const supplier = await prisma.supplier.findUnique({ where: { email } });

        if (!supplier || !(await bcrypt.compare(password, supplier.password))) {
            throw new AppError("Invalid supplier credentials", 401);
        }

        const token = jwt.sign({ id: supplier.id, type: "SUPPLIER" }, JWT_SECRET, { expiresIn: "1d" });
        const encryptedToken = encrypt(token);

        // Simpan token di cookies
        res.cookie("supplierToken", encryptedToken, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000 // 1 hari
        });

        res.status(200).json({ message: "Supplier login successful", token: encryptedToken });
    } catch (error) { next(error); }
};