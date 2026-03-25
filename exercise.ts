//Substitute Algorithm reemplazar algoritmo

//Codigo base
interface User { id: number; role: string; name: string; }

export function getAdminUser(users: User[]): User | null {
  for (let i = 0; i < users.length; i++) {
    if (users[i].role === 'admin') {
      return users[i];
    }
  }
  return null;
}

//Refactor
export function getAdminUser(users: User[]): User | undefined {
  return users.find(user => user.role === 'admin');
}

//La función "find" cumple el mismo rol del for en el primer codigo, el cual es recorrer el arreglo buscando
//al primer elemento que cumpla la condición, en este caso, un usuario con Rol de admin 

//por lo que next nos facilita el trabajo y nos permite reducir en gran medida las lineas de codigo


///////////////////////////////////////////////////
///////////////////////////////////////////////////


//Duplicate Observed Data

export const Order = () => {
  const [price, setPrice] = useState(100);

  const totalWithTax = price * 1.15; 

  return <div>Total: {totalWithTax}</div>;
};

//Refactor

export interface OrderData {
    price: number;
}

export const calculateTotal = (order: OrderData) => order.price * 1.15;

import {calculateTotal, OrderData} from '/domain/OrderLogic';

export const Order = () => {
    const [order, setOrder] = useState <orderData>({prince: 100});
    return <div>Total: {calculatetotal(order)}</div>;
};

//el primer codigo es corto pero mezcla la logica dentro de la interfaz por lo que se hace complicado de reutilizar a futuro
//number se convierte en un objeto y no en un número suelto, la función calculate total permite recibir un objeto orderData y devolver el total junto al impuesto
//esto ahora es reutilizable
//la interfaz solo muestra el resultado y no calcula nada.

///////////////////////////////////////////////////
///////////////////////////////////////////////////

//Consolidate Conditional Expression

function canAccessPremium(user: { isLogged: boolean, hasSubscription: boolean, isAdmin: boolean }): boolean {
  if (!user.isLogged) return false;
  if (!user.hasSubscription) return false;
  if (!user.isAdmin) return false;
  
  return true;
}

//Refactor

function canAccessPremium(user: { isLogged: boolean, hasSubscription: boolean, isAdmin: boolean }): boolean {
  const isInvalidUser = !user.isLogged || !user.hasSubscription || !user.isAdmin;
  
  if (isInvalidUser) return false;

  return true;
}

//Encontramos tres if diferentes devuelven el mismo valor (false) y usamos OR (||) para agrupar las condiciones en una variable con el nombre "isInvalidUser"
//Ahora el código comunica que si cualquiera de estas cosas falla, el resultado es el mismo.

///////////////////////////////////////////////////
///////////////////////////////////////////////////

//Replace Method with Method Object

function calculateShipping(basePrice: number, distance: number, weight: number): number {
  let primaryTax = basePrice * 0.1;
  let distanceFee = distance * 0.5;
  let weightExtra = weight > 10 ? 20 : 0;
  
  return basePrice + primaryTax + distanceFee + weightExtra;
}

//Refactor

class ShippingCalculator {
  constructor(
    private basePrice: number,
    private distance: number,
    private weight: number
  ) {}

  execute(): number {
    return this.basePrice + this.getTax() + this.getDistanceFee() + this.getWeightExtra();
  }

  private getTax() { return this.basePrice * 0.1; }
  private getDistanceFee() { return this.distance * 0.5; }
  private getWeightExtra() { return this.weight > 10 ? 20 : 0; }
}

const total = new ShippingCalculator(100, 50, 12).execute();

//Creamos ShippingCalculator donde los parámetros de la función original ahora son propiedades del constructor, dividimos la lógica principal en métodos pequeños (getTax, getDistanceFee) 
// que comparten el estado del objeto.
