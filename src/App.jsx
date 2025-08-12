import "./styles.css"

import loginImage from "./assets/undraw_hire_hadq.svg"

function Formulario() {
  return (
    <form className="formulario">

    <div className="formulario-img">
      <img src={loginImage} alt="" srcSet=""/>
    </div>

    <label htmlFor="email">Email</label>
    <input type="email" id="e1" name="email" placeholder="Digite seu email" required/>

    <label htmlFor="senha">Senha</label>
    <input type="password" id="s1" name="senha" placeholder="Digite sua senha" required/>

    <MyButton/>
    </form>
  )
  
} 


function MyButton() {
  return (
    <button className="botao">Cadastrar</button>
  )
}



function App() {
  return (
    <>  
    <h1>Cadastre-se já!</h1>
    <Formulario/>
    </>
  )
}

export default App 