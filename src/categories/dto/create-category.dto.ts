import { IsNotEmpty } from "class-validator";

export class CreateCategoryDto {

   @IsNotEmpty({ message: 'Nombre requerido' })
   name: string
}
