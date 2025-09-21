// src/cats/dto/create-cat.dto.ts
export class CreateCatDto {
  readonly name: string;
  readonly age: number;
  readonly breed: string;
  readonly owner: {
     _id?:string;
     name?:string;
     email?:string;
     phone?:string;
  };
}
