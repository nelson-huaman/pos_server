import { IsDateString, IsInt, IsNotEmpty, Max, Min } from "class-validator"

export class CreateCouponDto {

   @IsNotEmpty({ message: 'El nombre del cupon es requerido' })
   name: string

   @IsNotEmpty({ message: 'El descuento no po ir vacio' })
   @IsInt({ message: 'El descuento debe ser entre 1 y 100' })
   @Max(10, { message: 'El descuento máximo es de 100' })
   @Min(1, { message: 'El descuento mínimo es de 1' })
   percentage: number

   @IsNotEmpty({ message: 'la fecha es requerido' })
   @IsDateString({}, { message: 'fecha no válida' })
   expirationDate: Date
}
