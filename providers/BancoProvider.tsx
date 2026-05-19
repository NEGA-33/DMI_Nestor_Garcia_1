import { useContext, useState } from 'react'
import { Vista } from '../models/Vista'
import { BancoContext } from '../context/BancoContext'
import { Transaccion } from '../models/Transaccion'

export default function BancoProvider(props: Vista) {

  const [saldo, setSaldo] = useState(10000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  function depositar(transaccion: Transaccion) {
    setSaldo(saldo + 500);  
    setTransacciones([...transacciones, transaccion]); 
  }

  function transferir(transaccion: Transaccion) {
    setSaldo(saldo - transaccion.monto);  
    setTransacciones([...transacciones, transaccion]); 
  }

  return (
    <BancoContext.Provider value={{ saldo, transacciones, depositar, transferir }}>
      {props.children}
    </BancoContext.Provider>
  )
}

// El atajo para consumir — igual que useContextPersona() del ejercicio
export function useBancoContext() {
  return useContext(BancoContext);
}