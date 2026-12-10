// Importamos los decoradores
import {Table, Column, Model, DataType, Default} from 'sequelize-typescript';

// Para crear una tabla
@Table({
    tableName: 'products'
})

// Clase que extiende de Model para crear modelos
class Product extends Model {
    // Definimos atributos
    // Crear la columna con su tipo
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string // Nombre de la columna

    // Crear la columna con su tipo
    @Column({
        type: DataType.FLOAT
    })
    declare price: number // Nombre de la columna

    @Default(true) // El valor por defecto de la columna
    @Column({ // Crear la columna con su tipo
        type: DataType.BOOLEAN
    })
    declare availability: boolean // Nombre de la columna
}

export default Product