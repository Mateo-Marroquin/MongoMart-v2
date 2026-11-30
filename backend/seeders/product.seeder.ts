import { Product } from "../interfaces/product.interface";
import { ProductModel } from "../models/product.model";

type Gender = 'm' | 'f';

interface Item {
    name: string;
    gender: Gender;
}

type Adjective = [string, string];

interface AreaConfig {
    items: Item[];
    adjectives: Adjective[];
    minPrice: number;
    maxPrice: number;
    minStock: number;
    maxStock: number;
}

const catalog: Record<string, AreaConfig> = {
    abarrotes: {
        items: [
            { name: 'Manzana', gender: 'f' },
            { name: 'Plátano', gender: 'm' },
            { name: 'Naranja', gender: 'f' },
            { name: 'Pan', gender: 'm' },
            { name: 'Leche', gender: 'f' },
            { name: 'Queso', gender: 'm' },
            { name: 'Arroz', gender: 'm' },
            { name: 'Jitomate', gender: 'm' },
            { name: 'Aguacate', gender: 'm' },
            { name: 'Zanahoria', gender: 'f' },
            { name: 'Yogur', gender: 'm' },
            { name: 'Café', gender: 'm' },
        ],
        adjectives: [
            ['Fresco', 'Fresca'],
            ['Orgánico', 'Orgánica'],
            ['Natural', 'Natural'],
            ['Premium', 'Premium'],
            ['Clásico', 'Clásica'],
            ['Económico', 'Económica'],
        ],
        minPrice: 1, maxPrice: 20, minStock: 50, maxStock: 200,
    },
    electrónica: {
        items: [
            { name: 'Teclado', gender: 'm' },
            { name: 'Laptop', gender: 'f' },
            { name: 'Ratón', gender: 'm' },
            { name: 'Monitor', gender: 'm' },
            { name: 'Cámara Web', gender: 'f' },
            { name: 'Bocina', gender: 'f' },
            { name: 'Tableta', gender: 'f' },
            { name: 'Cargador', gender: 'm' },
            { name: 'Disco SSD', gender: 'm' },
        ],
        adjectives: [
            ['Pro', 'Pro'],
            ['Inteligente', 'Inteligente'],
            ['Compacto', 'Compacta'],
            ['Inalámbrico', 'Inalámbrica'],
            ['Ultra', 'Ultra'],
            ['Básico', 'Básica'],
        ],
        minPrice: 15, maxPrice: 1500, minStock: 5, maxStock: 50,
    },
    'cuidado personal': {
        items: [
            { name: 'Champú', gender: 'm' },
            { name: 'Jabón', gender: 'm' },
            { name: 'Pasta Dental', gender: 'f' },
            { name: 'Desodorante', gender: 'm' },
            { name: 'Loción', gender: 'f' },
            { name: 'Rastrillo', gender: 'm' },
            { name: 'Acondicionador', gender: 'm' },
            { name: 'Crema Facial', gender: 'f' },
            { name: 'Perfume', gender: 'm' },
            { name: 'Bloqueador Solar', gender: 'm' },
        ],
        adjectives: [
            ['Suave', 'Suave'],
            ['Natural', 'Natural'],
            ['Hidratante', 'Hidratante'],
            ['Premium', 'Premium'],
            ['Clásico', 'Clásica'],
            ['Familiar', 'Familiar'],
        ],
        minPrice: 2, maxPrice: 60, minStock: 30, maxStock: 150,
    },
    hogar: {
        items: [
            { name: 'Lámpara', gender: 'f' },
            { name: 'Almohada', gender: 'f' },
            { name: 'Sábana', gender: 'f' },
            { name: 'Cojín', gender: 'm' },
            { name: 'Cortina', gender: 'f' },
            { name: 'Sartén', gender: 'f' },
            { name: 'Olla', gender: 'f' },
            { name: 'Espejo', gender: 'm' },
            { name: 'Tapete', gender: 'm' },
            { name: 'Vaso', gender: 'm' },
        ],
        adjectives: [
            ['Moderno', 'Moderna'],
            ['Elegante', 'Elegante'],
            ['Clásico', 'Clásica'],
            ['Resistente', 'Resistente'],
            ['Decorativo', 'Decorativa'],
            ['Práctico', 'Práctica'],
        ],
        minPrice: 5, maxPrice: 200, minStock: 10, maxStock: 100,
    },
    ropa: {
        items: [
            { name: 'Camisa', gender: 'f' },
            { name: 'Playera', gender: 'f' },
            { name: 'Pantalón', gender: 'm' },
            { name: 'Chamarra', gender: 'f' },
            { name: 'Vestido', gender: 'm' },
            { name: 'Sudadera', gender: 'f' },
            { name: 'Calcetín', gender: 'm' },
            { name: 'Gorra', gender: 'f' },
            { name: 'Bufanda', gender: 'f' },
            { name: 'Short', gender: 'm' },
        ],
        adjectives: [
            ['Casual', 'Casual'],
            ['Elegante', 'Elegante'],
            ['Cómodo', 'Cómoda'],
            ['Clásico', 'Clásica'],
            ['Deportivo', 'Deportiva'],
            ['Ligero', 'Ligera'],
        ],
        minPrice: 5, maxPrice: 120, minStock: 20, maxStock: 150,
    },
    deportes: {
        items: [
            { name: 'Balón', gender: 'm' },
            { name: 'Raqueta', gender: 'f' },
            { name: 'Pesa', gender: 'f' },
            { name: 'Tapete de Yoga', gender: 'm' },
            { name: 'Bicicleta', gender: 'f' },
            { name: 'Casco', gender: 'm' },
            { name: 'Guante', gender: 'm' },
            { name: 'Cuerda para Saltar', gender: 'f' },
            { name: 'Botella Deportiva', gender: 'f' },
        ],
        adjectives: [
            ['Profesional', 'Profesional'],
            ['Ligero', 'Ligera'],
            ['Resistente', 'Resistente'],
            ['Ajustable', 'Ajustable'],
            ['Compacto', 'Compacta'],
            ['Ergonómico', 'Ergonómica'],
        ],
        minPrice: 5, maxPrice: 400, minStock: 10, maxStock: 80,
    },
    juguetes: {
        items: [
            { name: 'Muñeca', gender: 'f' },
            { name: 'Carrito', gender: 'm' },
            { name: 'Rompecabezas', gender: 'm' },
            { name: 'Peluche', gender: 'm' },
            { name: 'Pelota', gender: 'f' },
            { name: 'Robot', gender: 'm' },
            { name: 'Set de Bloques', gender: 'm' },
            { name: 'Tren', gender: 'm' },
            { name: 'Juego de Mesa', gender: 'm' },
        ],
        adjectives: [
            ['Divertido', 'Divertida'],
            ['Educativo', 'Educativa'],
            ['Colorido', 'Colorida'],
            ['Interactivo', 'Interactiva'],
            ['Clásico', 'Clásica'],
            ['Didáctico', 'Didáctica'],
        ],
        minPrice: 3, maxPrice: 80, minStock: 20, maxStock: 120,
    },
    papelería: {
        items: [
            { name: 'Cuaderno', gender: 'm' },
            { name: 'Libreta', gender: 'f' },
            { name: 'Lápiz', gender: 'm' },
            { name: 'Bolígrafo', gender: 'm' },
            { name: 'Marcador', gender: 'm' },
            { name: 'Carpeta', gender: 'f' },
            { name: 'Mochila', gender: 'f' },
            { name: 'Regla', gender: 'f' },
            { name: 'Engrapadora', gender: 'f' },
            { name: 'Calculadora', gender: 'f' },
        ],
        adjectives: [
            ['Escolar', 'Escolar'],
            ['Profesional', 'Profesional'],
            ['Colorido', 'Colorida'],
            ['Resistente', 'Resistente'],
            ['Económico', 'Económica'],
            ['Premium', 'Premium'],
        ],
        minPrice: 1, maxPrice: 40, minStock: 50, maxStock: 300,
    },
    mascotas: {
        items: [
            { name: 'Alimento para Perro', gender: 'm' },
            { name: 'Alimento para Gato', gender: 'm' },
            { name: 'Juguete para Perro', gender: 'm' },
            { name: 'Collar', gender: 'm' },
            { name: 'Correa', gender: 'f' },
            { name: 'Cama para Mascota', gender: 'f' },
            { name: 'Rascador', gender: 'm' },
            { name: 'Transportadora', gender: 'f' },
            { name: 'Comedero', gender: 'm' },
            { name: 'Pecera', gender: 'f' },
        ],
        adjectives: [
            ['Resistente', 'Resistente'],
            ['Suave', 'Suave'],
            ['Ajustable', 'Ajustable'],
            ['Nutritivo', 'Nutritiva'],
            ['Premium', 'Premium'],
            ['Cómodo', 'Cómoda'],
        ],
        minPrice: 3, maxPrice: 120, minStock: 15, maxStock: 100,
    },
    herramientas: {
        items: [
            { name: 'Martillo', gender: 'm' },
            { name: 'Taladro', gender: 'm' },
            { name: 'Destornillador', gender: 'm' },
            { name: 'Llave Inglesa', gender: 'f' },
            { name: 'Sierra', gender: 'f' },
            { name: 'Pinza', gender: 'f' },
            { name: 'Cinta Métrica', gender: 'f' },
            { name: 'Nivel', gender: 'm' },
            { name: 'Linterna', gender: 'f' },
            { name: 'Caja de Herramientas', gender: 'f' },
        ],
        adjectives: [
            ['Profesional', 'Profesional'],
            ['Resistente', 'Resistente'],
            ['Ergonómico', 'Ergonómica'],
            ['Industrial', 'Industrial'],
            ['Compacto', 'Compacta'],
            ['Duradero', 'Duradera'],
        ],
        minPrice: 5, maxPrice: 250, minStock: 10, maxStock: 80,
    },
    limpieza: {
        items: [
            { name: 'Detergente', gender: 'm' },
            { name: 'Cloro', gender: 'm' },
            { name: 'Suavizante', gender: 'm' },
            { name: 'Escoba', gender: 'f' },
            { name: 'Trapeador', gender: 'm' },
            { name: 'Limpiador Multiusos', gender: 'm' },
            { name: 'Esponja', gender: 'f' },
            { name: 'Jabón Líquido', gender: 'm' },
            { name: 'Desinfectante', gender: 'm' },
        ],
        adjectives: [
            ['Concentrado', 'Concentrada'],
            ['Aromático', 'Aromática'],
            ['Antibacterial', 'Antibacterial'],
            ['Ecológico', 'Ecológica'],
            ['Eficaz', 'Eficaz'],
            ['Económico', 'Económica'],
        ],
        minPrice: 1, maxPrice: 30, minStock: 40, maxStock: 200,
    },
};

const areas = Object.keys(catalog);

const randomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const randomPrice = (min: number, max: number) =>
    Number((Math.random() * (max - min) + min).toFixed(2));

const pick = <T>(arr: T[]): T => arr[randomInt(0, arr.length - 1)];

function generateProduct(index: number): Product {
    const area = pick(areas);
    const config = catalog[area];
    const item = pick(config.items);
    const [masculine, feminine] = pick(config.adjectives);

    const adjective = item.gender === 'm' ? masculine : feminine;
    const name = `${item.name} ${adjective}`;

    const uniqueSeed = `${item.name}-${index}-${Date.now()}-${randomInt(1000, 9999)}`;

    return {
        name,
        price: randomPrice(config.minPrice, config.maxPrice),
        stock: randomInt(config.minStock, config.maxStock),
        area,
        imgUrl: `https://picsum.photos/seed/${encodeURIComponent(uniqueSeed)}/600/600`,
    };
}

export async function seedProducts(count: number = 1000) {
    try {
        const products: Product[] = Array.from({ length: count }, (_, i) => generateProduct(i));

        await ProductModel.deleteMany({});
        await ProductModel.insertMany(products);

        console.log(`Tabla de productos poblada con éxito: ${count} productos`);
    } catch (error) {
        console.log('Error al poblar la tabla de productos: ', error);
    }
}