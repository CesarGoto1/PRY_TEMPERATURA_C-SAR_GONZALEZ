class Temperatura extends HTMLElement{
    constructor(){
                super();
                this.attachShadow({mode:"open"});
            }
            
            connectedCallback(){
                this.shadowRoot.innerHTML = `
                <link rel="stylesheet" href="./public/vendor/css/bootstrap.min.css">
                <div class="container col-12 my-5">
                    <label for="num1" class="my-5">Ingrese el valor a calcular: </label>
                    <input type="number" id="num1">
                    <button class="btn btn-outline-success" id="btnCalcular">Calcular</button>
                    <div class="card text-dark" id="resultado">
                    </div>
                </div>`;
                let conversion = this.getAttribute('formato') || "C-F";
                let btnCalcular = this.shadowRoot.querySelector('#btnCalcular');
                let resultado = this.shadowRoot.querySelector('#resultado');
                let num1 = this.shadowRoot.querySelector('#num1');
                btnCalcular.addEventListener('click',() =>{
                if(conversion =="F-C"){
                    const valor = (num1.value - 32) *(5/9);
                    resultado.textContent = `RESULTADO : ${valor}`;
                }else{
                    const valor = (num1.value * (9/5)) + 32;
                    resultado.textContent = `RESULTADO : ${valor}`;
                }
                });
            

            }

            
}

customElements.define("conversor-temperatura", Temperatura);    