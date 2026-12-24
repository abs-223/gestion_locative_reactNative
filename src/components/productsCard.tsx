import { View, Text } from 'react-native'
import React from 'react'
import { Product } from '@/types'

const productsCard = ({produit}:{produit: Product}) => {
  return (
   <View key={produit.id}>
           <Text>{produit.name}</Text>
           <Text>${produit.price.toFixed(2)}</Text>
       </View>
  )
}

export default productsCard