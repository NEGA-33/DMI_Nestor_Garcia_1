import { createContext } from "react";
import { Transaccion } from "../models/Transaccion";

export const BancoContext = createContext({
    saldo: 10000,
    transacciones: [] as Transaccion[],
    depositar: (transacciones: Transaccion) => {},
    transferir: (transacciones: Transaccion) => {}
})
