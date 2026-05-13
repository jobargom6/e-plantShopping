import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Inicializamos items como un arreglo vacío
  },
  reducers: {
    // Agrega un nuevo artículo al carrito
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;
      
      // Verificamos si el artículo ya existe en el carrito
      const existingItem = state.items.find(item => item.name === name);
      
      if (existingItem) {
        // Si ya existe, solo incrementamos su cantidad
        existingItem.quantity++;
      } else {
        // Si no existe, lo agregamos al arreglo con una cantidad inicial de 1
        state.items.push({ name, image, cost, quantity: 1 });
      }
    },
    
    // Elimina un artículo del carrito según su nombre
    removeItem: (state, action) => {
      // Extraemos el nombre. Esto soporta tanto si mandas el objeto completo como si solo mandas el string del nombre
      const name = action.payload.name || action.payload;
      
      // Filtramos el arreglo para conservar todos los artículos EXCEPTO el que coincide con el nombre
      state.items = state.items.filter(item => item.name !== name);
    },
    
    // Actualiza la cantidad de un artículo específico
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      
      // Buscamos el artículo por su nombre
      const itemToUpdate = state.items.find(item => item.name === name);
      
      // Si el artículo existe, actualizamos su propiedad de cantidad
      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;