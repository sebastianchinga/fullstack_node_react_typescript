import axios from "axios";
import { DraftProductSchema, ProductSchema, ProductsSchema, type Product } from "../types";
import { number, parse, pipe, safeParse, string, transform } from 'valibot';
import { toBoolean } from "../utils";

type ProductData = {
    [k: string]: FormDataEntryValue;
}

export async function addProduct(data: ProductData) {
    try {
        // Verficamos que data cumpla o coincida con el schema
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: +data.price
        });

        if (result.success) {
            // Le mandamos la url de la api
            const url = `${import.meta.env.VITE_API_URL}/api/products`;
            // Hacemos la peticion con axios, pasandole la url y los datos de result
            await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            })
        } else {
            throw new Error('Datos no válidos')
        }
    } catch (error) {
        console.log(error);
    }
}

export async function getProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const { data } = await axios(url);
        // console.log(data);
        const result = safeParse(ProductsSchema, data.data);
        if (result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error')
        }
    } catch (error) {
        throw error;
        console.log(error);
    }
}

export async function getProductsById(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const { data } = await axios(url);
        const result = safeParse(ProductSchema, data.data);
        if (result.success) {
            return result.output
        } else {
            throw new Error('Hubo un error')
        }
    } catch (error) {
        console.log(error);
    }
}

export async function updateProduct(data: ProductData, id: Product['id']) {
    try {
        // Schema para transformar string a numero
        const NumberSchema = pipe(string(), transform(Number), number())
        // Validamos que los datos que vienen desde la busqueda sean lo mismo del schema
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: parse(NumberSchema, data.price),
            availability: toBoolean(data.availability.toString())
        })

        if (result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
            await axios.put(url, result.output);
        }
    } catch (error) {
        console.log(error);
    }
}

export async function deleteProduct(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        await axios.delete(url);
    } catch (error) {
        console.log(error);
    }
}

export async function updateProductAvailavility(id:Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        await axios.patch(url)
    } catch (error) {
        console.log(error);
    }
}