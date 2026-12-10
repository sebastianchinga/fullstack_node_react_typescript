import { Form, Link, redirect, useActionData, type ActionFunctionArgs } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import ProductForm from "../components/ProductForm";

export async function action({ request }: ActionFunctionArgs) { //request: lo que enviamos al servidor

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

  // Agregamos un product
  await addProduct(data);

  // Redireccionamos a otra pagina
  return redirect('/')

}

export default function NewProduct() {

  const error = useActionData() as string;

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500">Registrar Productos</h2>
        <Link to="/" className="rounded-lg bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500">Volver a Productos</Link>
      </div>

      {/* Si hay error mostramos el componente */}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <Form
        className="mt-10"
        method="POST"

      >

        <ProductForm />
        <input
          type="submit"
          className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Registrar Producto"
        />
      </Form>
    </>
  )
}
