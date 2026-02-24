import {useState} from "react";
import "./App.module.css";

export default function App() {
    const [numero, setNumero] = useState(0);
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState('');
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');

    const imc = peso && altura
        ? (Number(peso) / (Number(altura) * Number(altura)))
        : 0;

    function adicionar(){
        setNumero(numero + 1);
        console.log(numero)
    }

    function remover(){
        setNumero(numero - 1);
        console.log(numero)
    }

    function AlteraNome(e) {
        setNome(e.target.value);
    }

    function AlteraIdade(e) {
        setIdade(e.target.value)
    }

    function AlteraPeso(e) {
        setPeso(e.target.value);
    }

    function AlteraAltura(e) {
        setAltura(e.target.value);
    }

    return (
        <div>

            <p>Seu nome é {nome}</p>
            <input type="text"
                   placeholder="Digite o seu nome"
                   value={nome}
                   onChange={AlteraNome}/>
            <br/> <br/>

            <p>Sua idade é {idade}</p>
            <input type="number"
                   placeholder="Digite sua idade"
                   value={idade}
                   onChange={AlteraIdade}/>

            <br/> <br/>

            <p>Total {numero}</p>
            <button onClick={adicionar}>Adicionar</button>
            <button onClick={remover}>remover</button>

            <br/><br/><br/>
            <p>Calcule seu imc!</p>
            <br/>

            <input
                type="number"
                placeholder="Digite o seu peso"
                value={peso}
                onChange={AlteraPeso}
            />

            <input
                type="number"
                placeholder="Digite sua altura"
                value={altura}
                onChange={AlteraAltura}
            />
            <p>(exemplo: 1.65 de altura)</p>

            <p>Seu imc: {imc.toFixed(2)}</p>

            {/* Classificação usando o padrão && */}
            {imc > 0 && imc < 18.5 && <p>Você está magra (abaixo do peso)</p>}
            {imc >= 18.5 && imc < 25 && <p>Peso normal</p>}
            {imc >= 25 && imc < 30 && <p>Acima do peso</p>}
            {imc >= 30 && <p>Obesidade</p>}

        </div>
    )
}