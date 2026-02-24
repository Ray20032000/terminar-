import css from "./Header.module.css"

export default function Header() {
    return (
        <header className={css.claro}>
            <div>
                <img className={css.logo} src="/logo.png" />
                <h1 className={css.logo_escrita}>BOOK PLUS</h1>
            </div>

            <div className={css.move}>
                <input className={css.pesquisa} type="text" id="meuInput" placeholder="Digite algo"/>
                <button className={css.arredonda} type="submit">
                    <img className={css.lupa}  src="/lupa.png"/>
                </button>
            </div>
            <nav className={css.botoes}>
                <a className={css.butao} href="#">Catalogo</a>
                <a className={css.butao} href="#">Lançamentos</a>
                <a className={css.butao} href="#">Mais Vendidos</a>
                <button className="botao">Login Admin</button>
            </nav>
        </header>
    )
}