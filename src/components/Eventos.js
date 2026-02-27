function Eventos({numero}){

    function meuEvento(){
        console.log(`Fui ativado ${{numero}}`)

    }

    return(
        <div>
            <p>Clique para dedparar um evento</p>
            <button onClick={meuEvento}>Ativar</button>
        </div>
    )
}


export default Eventos