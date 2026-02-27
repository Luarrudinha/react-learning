import { useState } from "react"

function Form(){

    function cadastrarUsuaio(e){          
        e.preventDefault()                   //isso faz com que a página n recarregue após enviar, então oq vc digitar vai ficar ali
        console.log(`Usuário ${name} foi cadastrado com a senha ${password}`)

    }

    const [name, setName] = useState("luana")
    const [password, setPassword] = useState()

//SETNAME PARA ATRIBUIR O VALOR E NAME PARA PEGAR O VALOR

    return(
        <div>
            <h1>Meu cadastro</h1>

            <form onSubmit={cadastrarUsuaio}>  
                
                <div>
                    <label htmlFor="name">Nome: </label>
                    <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="Digite seu nome"
                    onChange={(e) => setName(e.target.value)} //a cada letra que eu digite mude o valor no state

                    ></input>
                </div>
                <div>
                    <label htmlFor="password">Senha: </label>
                    <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    placeholder="Digite a sua senha" 
                    onChange={(e) => setPassword(e.target.value)} >

                    </input>

                </div>
                <div>
                    <input type="submit" value="Cadastrar"></input>
                </div>
            </form>
        </div>
    )
}


export default Form