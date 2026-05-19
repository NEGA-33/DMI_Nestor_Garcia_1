import { Text, FlatList } from 'react-native'
import React from 'react'
import { Transaccion } from '../models/Transaccion'
import { useBancoContext } from '../providers/BancoProvider'

export default function ListaTransacciones() {

  const { transacciones } = useBancoContext();

  return (
    <FlatList
      data={transacciones}
      keyExtractor={(item: Transaccion) => item.id.toString()}
      renderItem={({ item }) => (
        <Text>{item.descripcion} - L. {item.monto.toFixed(2)}</Text>
      )}
    />
  )
}

