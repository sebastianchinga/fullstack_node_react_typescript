import swaggerJSDoc from "swagger-jsdoc"; // Importamos swagger-jsdoc
import { SwaggerUiOptions } from "swagger-ui-express";

// Objeto de opciones con el tipado swaggerJSDoc.Options
const options: swaggerJSDoc.Options = {
    // definiciones de swagger
    swaggerDefinition: {
        openapi: '3.0.2',
        tags: [
            {
                name: 'Products',
                description: 'API operations related to products'
            }
        ],
        info: {
            title: 'REST API Node.js/Express/TypeScript',
            version: "1.0.0",
            description: "API Docs for Products"
        }
    },
    // Las rutas donde estarán las rutas de la api a documentar
    apis: ['./src/router.ts']
}

// Las especificaciones
const swaggerSpec = swaggerJSDoc(options)

const swaggerUiOptions: SwaggerUiOptions = {
    customCss: `
        .topbar-wrapper .link {
            content: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIhSOKlk96859kr4_BsDClSXpq1CLByilCfYXWpUjBJGuGmN4uZAKDv03k&s=10');
            height: 80px;
            width: 20px;
        }
        .swagger-ui .topbar {
            background-color: #2b3b45
        }
    `,
    customSiteTitle: 'Documentacion REST API Express/TypeScript'
}

export default swaggerSpec
export {
    swaggerUiOptions
}