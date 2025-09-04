describe("teste para entrar na pagina inicial", () =>{
  it("deve entrar na pagina inicial", () => {
      cy.visit("index.html");

    it("teste para clicar no botao",() =>{
      cy.get('#search-btn').click()


    });
    })
  })
  
      /*caso de teste2*/
describe("teste de botao ", () =>{
  it("teste de botao", () => {
      cy.visit("index.html");

    it("teste para ver se o botao (proxima pagina) funciona",() =>{
      cy.get('#next-page')


    });
    })
  })


      /*caso de teste 3*/
  describe("teste de hover", () =>{
  it("teste de hover", () => {
      cy.visit("index.html");

    it("teste para ver se o hover funciona",() =>{
      cy.get('#.card:hover ')


    });
    })
  })



          /*caso de teste 4*/
describe("teste de IMGs", () =>{
  it("teste de IMGs", () => {
      cy.visit("index.html");

    it("teste para ver se tem imagens nos cards",() =>{
     cy.get(':nth-child(1) > .card > .card-img-top')


    });
    })
  })


  /*caso de teste 5*/

  describe("teste para ver se há um link que acesse o github do DEV", () =>{
  it("teste para ver se há um link que acesse o github do DEV", () => {
      cy.visit("index.html");

    it("teste para ver se o link do git esta presente",() =>{
     cy.get('cy.get('[href="https://github.com/juzeexs"])


    });
    })
  })


/*caso de teste 6*/

describe("teste para ver se todos os itens estão alinhados", () =>{
  it("teste para ver se todos os itens estão alinhados", () => {
      cy.visit("index.html");

    it("teste para ver se o link do git esta presente",() =>{
     cy.get('.text-center > p')


    });
    })
  })

/*caso de teste 7*/

describe("teste para ver se o imput funciona", () =>{
  it("teste para ver se o imput funciona", () => {
      cy.visit("index.html");

    it("teste para ver se o imput funciona",() =>{
     cy.get('#search-input')

    });
    })
  })



  /*caso de teste 8*/

  describe("teste para ver se o link do whatssap esta no site ", () =>{
  it("teste para ver se o link do whatssap esta no site", () => {
      cy.visit("index.html");

    it("teste para ver se o link do whatssap esta no site",() =>{
     cy.get('[href="https://wa.me/51989251530"]')

    });
    })
  })




  /*caso de teste 9*/

  describe("teste para ver se ha cads no site", () =>{
  it("ha cads no site", () => {
      cy.visit("index.html");

    it("deve conter cads no site",() =>{
      cy.get(':nth-child(5) > .card > .card-body')

    });
    })
  })


        /*Caso de teste 10*/ 

  describe("teste da api chart.js", () =>{
  it("teste para ver se há uma API chart.js no site", () => {
      cy.visit("index.html");

    it("deve conter cads no site",() =>{
     cy.get('#chartContainer')

    });
    })
  })
