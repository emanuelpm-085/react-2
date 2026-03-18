import "./login.css"
export default function LoginPage(){
    return(
        <>
        <form className="container-form">
            <label  className="container-login" htmlFor="user">Usúario</label>
            <input type="text" name="user" id="user" />

            <label className="container-pass" htmlFor="password">Senha</label>
            <input type="password" name="password" id="password" />

            <button type="submit">Fazer Login</button>
        </form>
        </>
    )
}