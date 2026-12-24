import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { produits } from '@/constants/theme'
import productsCard from './productsCard'
const products = () => {
    const [productsList, setProductsList] = React.useState(produits)
    console.log("Product list : ",produits)
return (
<View style={styles.container}>
    <Text>products</Text>
    {
    productsList.map(product => (
    <>  
     <productsCard key={product.id} produit={product} />
    </>

    ))}

</View>
)
}

export default products

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
});
