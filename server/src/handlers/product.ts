import { Request, Response } from 'express'
// import { check, validationResult } from 'express-validator';
import Product from '../models/Product.model';

export const createProduct = async (req: Request, res: Response) => {

    // // Validación
    // check: se usa en funciones asincronas
    // await check('name')
    //     .notEmpty().withMessage('El nombre del producto no puede ir vacío')
    //     .run(req);

    // await check('price')
    //     .isNumeric().withMessage('El valor no es válido')
    //     .notEmpty().withMessage('El nombre del producto no puede ir vacío')
    //     // value es el valor que recibe
    //     .custom((value) => value > 0).withMessage('El precio no debe tener negativos')
    //     .run(req);

    // let errors = validationResult(req); // Para que lea los campos que hemos ingresado
    // if (!errors.isEmpty()) {
    //     return res.status(400).json({ errors: errors.array() })
    // }


    try {
        const product = await Product.create(req.body); // Creamos instancia y guardamos a la base de datos
        res.status(201).json({ data: product })
    } catch (error) {
        console.log(error);
    }
}

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            order: [['id', 'ASC']]
        });
        res.json({ data: products })
    } catch (error) {
        console.log(error);
    }
}

export const getProductById = async (req: Request, res: Response) => {

    try {
        const id = Number(req.params.id) // Convertir el id a número
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            })
        }

        res.json({ data: product })
    } catch (error) {
        console.log(error);
    }
}

export const updateProduct = async (req: Request, res: Response) => {

    // Verificar que el product exista
    const id = Number(req.params.id) // Convertir el id a número
    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        })
    }

    // Actualizar
    await product.update(req.body) // Actualizamos con lo que mandamos en el form (req.body)
    await product.save() // Guarda en la base de datos

    res.json({ data: product })
}

export const updateAvailability = async (req: Request, res: Response) => {
    // Verificar que el product exista
    const id = Number(req.params.id) // Convertir el id a número
    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' })
    }

    // Actualizar
    // product.availability = req.body.availability;
    // product.dataValues: Para obtener los valor del objeto entero (key and value)
    product.availability = !product.dataValues.availability; // Especificamente availability, lo contrario
    await product.save() // Guarda en la base de datos

    res.json({ data: product })
}

export const deleteProduct = async (req: Request, res: Response) => {
    // Verificar que el product exista
    const id = Number(req.params.id) // Convertir el id a número
    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' })
    }

    // Eliminar
    await product.destroy();
    res.json({data: 'Producto eliminado'})
}