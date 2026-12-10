import { Form, Link, redirect, useActionData, useLoaderData, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { addProduct, getProductsById, updateProduct } from "../services/ProductService";
import type { Product } from "../types";
import ProductForm from "../components/ProductForm";

export async function loader({ params }: LoaderFunctionArgs) {
  if (params.id !== undefined) {
    const product = await getProductsById(+params.id)
    // await getProductsById(+params.id)
    if (!product) {
      // throw new Response('', {status: 404, statusText: 'No Encontrado'})
      return redirect('/')
    }
    return product
  }
}

export async function action({ request, params }: ActionFunctionArgs) { //request: lo que enviamos al servidor

  // Recuperando datos del form
  const data = Object.fromEntries(await request.formData())

  let error = '';

  // Validamos si los values son vacios
  if (Object.values(data).includes('')) {
    // Llenamos esa variable
    error = 'Todos los campos son obligatorios'
  }

  // Si error tiene info
  if (error.length) {
    // Retornamos ese error
    return error
  }

  // Validamos que paramas.id no sea undefined
  if (params.id !== undefined) {
    // Agregamos un product
    await updateProduct(data, +params.id);
    // Redireccionamos a otra pagina
    return redirect('/')
  }
}

const availabilityOptions = [
  { name: 'Disponible', value: true },
  { name: 'No Disponible', value: false }
]

export default function EditProduct() {

  const product = useLoaderData() as Product

  const error = useActionData() as string;
  // const location = useLocation();
  // location.state
  // const { state } = useLocation();

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500">Editar Producto</h2>
        <Link to="/" className="rounded-lg bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500">Volver a Productos</Link>
      </div>

      {/* Si hay error mostramos el componente */}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <Form
        className="mt-10"
        method="POST"
      >

        <ProductForm 
          product={product}
        />


        <div className="mb-4">
          <label
            className="text-gray-800"
            htmlFor="availability"
          >Disponibilidad:</label>
          <select
            id="availability"
            className="mt-2 block w-full p-3 bg-gray-50"
            name="availability"
            defaultValue={product?.availability.toString()}
          >
            {availabilityOptions.map(option => (
              <option key={option.name} value={option.value.toString()}>{option.name}</option>
            ))}
          </select>
        </div>

        <input
          type="submit"
          className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Guardar Cambios"
        />
      </Form>
    </>
  )
}
