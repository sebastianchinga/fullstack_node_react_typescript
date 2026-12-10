import { Form, Link, redirect, useFetcher, useNavigate, type ActionFunctionArgs } from "react-router-dom"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProps = {
    product: Product
}

export async function action({ params }: ActionFunctionArgs) { //request: lo que enviamos al servidor
    if (params.id !== undefined) {
        await deleteProduct(+params.id)
        return redirect('/')
    }
}

export default function ProductDetails({ product }: ProductDetailsProps) {

    const fetcher = useFetcher();

    const navigate = useNavigate()

    const isAvailable = product.availability

    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form method="POST">
                    <button 
                        className={`${isAvailable ? 'text-black' : 'text-red-600'} rounded-lg p-2 text-sm uppercase font-bold w-full border border-black hover:cursor-pointer`}
                        type="submit" 
                        name="id" 
                        value={product.id}
                    >
                        {isAvailable ? 'Disponible' : 'No Disponible'}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    <button
                        onClick={() => navigate(`/productos/${product.id}/editar`)}
                        className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center">
                        Editar
                    </button>
                    <Form
                        method="POST"
                        action={`productos/${product.id}/eliminar`}
                        className="w-full"
                        onSubmit={(e) => {
                            if (!confirm('¿Eliminar?')) {
                                e.preventDefault()
                            }
                        }}
                    >
                        <input type="submit" value="Eliminar" className="bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center" />
                    </Form>
                </div>
            </td>
        </tr>
    )
}
