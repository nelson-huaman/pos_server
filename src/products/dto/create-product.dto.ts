import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateProductDto {

   @IsNotEmpty({ message: 'Nombre requerido' })
   @IsString({ message: 'Nombre no válido' })
   name: string

   @IsNotEmpty({ message: 'Imagen requerido' })
   image: string

   @IsNotEmpty({ message: 'Precio requerido' })
   @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Precio no válido' })
   price: number

   @IsNotEmpty({ message: 'Cantidad requerido' })
   @IsNumber({ maxDecimalPlaces: 0 }, { message: 'Cantidad no válido' })
   inventory: number

   @IsNotEmpty({ message: 'Categoría requerido' })
   @IsInt({ message: 'Categoría no válida' })
   categoryId: number
}
