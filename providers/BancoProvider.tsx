import { useContext, useState } from 'react';
import { Vista } from '../models/Vista';
import { BancoContext } from '../context/BancoContext';
import { Transaccion } from '../models/Transaccion';

export default function BancoProvider(props: Vista) {

  const [saldo, setSaldo] = useState(10000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  function depositar() {
    setSaldo(saldo + 500);
    setTransacciones([...transacciones, {
      id: transacciones.length + 1,
      monto: 500,
      descripcion: 'Depósito'
    }]);
  }

  function retirar() {
    setSaldo(saldo - 200);
    setTransacciones([...transacciones, {
      id: transacciones.length + 1,
      monto: 200,
      descripcion: 'Retiro'
    }]);
  }

  function transferir(transaccion: Transaccion) {
    setSaldo(saldo - transaccion.monto);
    setTransacciones([...transacciones, {
      ...transaccion,
      id: transacciones.length + 1
    }]);
  }

  return (
    <BancoContext.Provider value={{ saldo, transacciones, depositar, retirar, transferir }}>
      {props.children}
    </BancoContext.Provider>
  );
}

export function useBancoContext() {
  return useContext(BancoContext);
}