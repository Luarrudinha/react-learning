function Outralista({ itens }){
    return(
        <>
        <h3>Lista de teste: </h3>
        {itens.length > 0 ? (                  //se(if) itens.length for maior que 0 ele imprime alguma coisa (?)
            itens.map((item, index) => (       //pegue a lista itens, para cada item, execute está função: receba  o item e o índice, e devolva um <p> 
            <p key={index}>{item}</p>
        ))) : (                                //(:) significa o else
            <p>Não há itens na lista</p>
        )}
        </>
    )
}

export default Outralista 