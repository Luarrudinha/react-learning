import Button from "./evento/Button"

function Eventos(){

    function meuEvento(){
        console.log(`Ativando primeiro evento`)

    }

    function segundoEvento(){
        console.log("Ativando o segundo evento")
    }

    return(
        <div>
            <p>Clique para dedparar um evento</p>
            <Button event={meuEvento} text="Primeiro evento"/>
            <Button event={segundoEvento} text="Segundo evento"/>

        </div>
    )
}


export default Eventos