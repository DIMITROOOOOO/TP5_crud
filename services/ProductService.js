import AsyncStorage from '@react-native-async-storage/async-storage';

const PRODUCTS_KEY = '@products';

export const ProductService = {
  async getProducts() {
    try {
      const data = await AsyncStorage.getItem(PRODUCTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erreur lecture produits:', error);
      return [];
    }
  },

  async addProduct(product) {
    try {
      const products = await this.getProducts();
      const newProduct = {
        id: Date.now().toString(),
        ...product
      };
      const updatedProducts = [...products, newProduct];
      await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(updatedProducts));
      return newProduct;
    } catch (error) {
      console.error('Erreur ajout produit:', error);
      throw error;
    }
  },

  async updateProduct(updatedProduct) {
    try {
      const products = await this.getProducts();
      const updatedProducts = products.map(p => 
        p.id === updatedProduct.id ? updatedProduct : p
      );
      await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(updatedProducts));
      return updatedProduct;
    } catch (error) {
      console.error('Erreur modification produit:', error);
      throw error;
    }
  },

  async deleteProduct(id) {
    try {
      const products = await this.getProducts();
      const filteredProducts = products.filter(p => p.id !== id);
      await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(filteredProducts));
      return id;
    } catch (error) {
      console.error('Erreur suppression produit:', error);
      throw error;
    }
  }
};