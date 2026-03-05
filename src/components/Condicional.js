import { useState } from "react"

function Condicional(){
    
    const[email, setEmail] = useState()             //o email daqui vai virar userEmail
    const[userEmail, setUsersEmail] = useState()

    function enviarEmail(e){
        e.preventDefault()                //para não enviar o email
        setUsersEmail(email)

        console.log(userEmail)
    }

    function limparEmail(){                 //o userEmail vai passar a ser false, ent irá renderizar isso aqui
        setUsersEmail('')
    }


    return(
        <div>
            <h2>Cadastre seu e-mail</h2>
            <form>
                <input type="email" placeholder="Digite seu email" onChange={(e) => setEmail(e.target.value)}/>
                <button type="submit" onClick={enviarEmail}>
                    Enviar email
                </button>
                
                {userEmail &&(        //se o userEmail for preenchido 
                    <div>
                        <p>O e-mail do usuário é: {userEmail}</p>
                        <button onClick={limparEmail}>Limpar email</button>
                    </div>
                )}
            </form>
        </div>
    )
}


export default Condicional