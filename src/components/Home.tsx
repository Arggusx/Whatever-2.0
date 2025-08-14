const Home = () => {
    return (
        <>
            <h2 className="bg-black">
                douglas
            </h2>
            <div className=" bg-black">
                 <h1></h1> //style="font-family:cursive;font-size:30px;text-shadow:-1px -1px 0 #f0eeee"
                 <div> {/*style=margin:auto;width:170px */}
                    <button className="btn onclick=abrirDialogo() style=position:fixed;display:block id=abrir-dialogo">Sim</button>
                    <div className="caixa-dialogo id=minha-caixa-dialogo">
                        <div className="conteudo-caixa-dialogo">
                            <span className="fechar" >×</span> {/*onclick=fecharDialogo() */}
                            <h3> {/*style=text-align:left;margin:0 */}
                                <p>Prefiro um minuto ao seu lado</p>
                                <p>Do que uma vida inteira sem você,</p>
                                <p>Eu só entendi o que é amor</p>
                                <p>Quando você entrou na minha vida</p>
                                <p>E a deu sentido,</p>
                                <p>Com você, eu arrisco todos os passos</p>
                                <p>desta dança louca que é a vida.</p>
                            </h3>
                            <a href="https://www.youtube.com/watch?v=e7MkVxjmu8Q&ab_channel=Arggus"> {/*style=color:#111010;text-decoration:none;background-color:pink;padding:6px;border-radius:10px */}
                                CLIQUE AQUI
                            </a>
                        </div>
                    </div>
                    <button className="btn"> {/*onclick=desvia(this) style=position:absolute onmouseover=desvia(this) */}
                        Não
                    </button>
                </div>
            </div>
            <footer>
                <h5>©MakeforDouglas</h5>
            </footer>

            <div id="hearts-container"></div>
        </>
    );
};

export default Home;