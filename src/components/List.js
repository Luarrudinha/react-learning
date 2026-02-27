import Item from "./Item"

function List(){
    return(
        <>
            <h1>Minhas lista</h1>
            <Item marca = "Ferrari" ano_lancamento={1985}/>
            <Item marca ="fiat" ano_lancamento={1964}/>
            <Item marca="Gol"/>
            <Item marca="Fiesta"/>
            <Item/>
        </>
    )
}

export default List