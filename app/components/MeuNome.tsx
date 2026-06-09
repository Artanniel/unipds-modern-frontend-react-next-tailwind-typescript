"use client"
import { FC } from "react";

const MeuNome: FC<{ name: string; age: number; birthDate: Date }> = (props) => {
    console.log("Hello!")
    return <h1>Nome: {props.name} | Idade: {props.age} | Data de Nascimento: {props.birthDate.toLocaleDateString("pt-BR")}</h1>
}

export default MeuNome