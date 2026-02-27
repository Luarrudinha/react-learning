import PropTypes from 'prop-types'

function Item({marca, ano_lancamento}){
    return(
        <>
            <li>{marca} - {ano_lancamento}</li>
        </>
    )
}

Item.propTypes = {                    
    marca: PropTypes.string.isRequired,         //se nao mandar nada, ele vai reclamar e se o usuario digitar um numero, vai dar erro
    ano_lancamento: PropTypes.number,
}

Item.defaultProps = {            //se o campo tiver vazio
    marca: 'Faltou a marca', 
    ano_lancamento: 0,
}

export default Item 