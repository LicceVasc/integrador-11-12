
import perfil from "../../../../public/personCircle.png"
import notificacoes from "../../../../public/BellFill.png"
import "./index.css" 

const Funcionario = () => {
    return(
        <>
        <h1 className="logo">T-Chef</h1>
        <div className="redirecionamento-div">
            <div className="icons">
                <img className="icon-n" src={notificacoes} alt="" />
                <img className="icon-p" src={perfil} alt="" />
            </div>
        <h1 className="boasVindas">Olá, Anna!</h1>
        <h2 className="texto">Bem vinda a área de funcionários!</h2>
        <div className="buttons">
        <button className="btnInicio">Início</button>
        <button className="btnDesconectar">Desconectar</button>
        </div>
        
        </div>
        </>
    )
}

export default Funcionario;