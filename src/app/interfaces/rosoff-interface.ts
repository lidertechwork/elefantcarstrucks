// interfaces/producto.interface.ts
export interface ProductoRosoffInterface {
    referencia: string;
    descripcion: string;
    marca: string;
    precio: number;
}

export interface CategoriaProductosInterface {
    submarca: string;
    categoria: string;
    productos: ProductoRosoffInterface[];
}