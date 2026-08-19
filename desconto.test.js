const {
    calcularDesconto, classificarCliente 
} = require("./desconto");

describe("Testes da função calcularDesconto", () => {

    test("deve retornar R$ 50 para uma compra de R$ 50", () => {
        expect(calcularDesconto(50)).toBe(50);
    });

    test("deve retornar R$ 99 para uma compra de R$ 99", () => {
        expect(calcularDesconto(99)).toBe(99);
    });

    test("deve aplicar 10% de desconto em uma compra de R$ 100", () => {
        expect(calcularDesconto(100)).toBe(90);
    });


    test("deve aplicar 10% de desconto em uma compra de R$ 499", () => {
        expect(calcularDesconto(499)).toBe(449.1);
    });

    test("deve aplicar 20% de desconto em uma compra de R$ 500", () => {
        expect(calcularDesconto(500)).toBe(400);
    });


    test("deve aplicar 20% de desconto em uma compra de R$ 1000", () => {
        expect(calcularDesconto(1000)).toBe(800);
    });

    test("deve gerar erro para uma compra de R$ 0", () => {
        expect(() => calcularDesconto(0))
            .toThrow("Valor da compra inválido");
    });

    test("deve gerar erro para uma compra com valor negativo", () => {
        expect(() => calcularDesconto(-50))
            .toThrow("Valor da compra inválido");
    });

    /*
    11. Por que é importante testar os valores 99, 100 e 101?
    Porque esses valores estão próximos da mudança da regra de desconto.
    R$ 99 não recebe desconto, enquanto R$ 100 passa a receber 10%.
    O valor R$ 101 confirma que a regra continua funcionando depois do limite.
    */

    /*
    12. Por que é importante testar os valores 499, 500 e 501?
    Porque R$ 500 é o limite entre 10% e 20% de desconto.
    R$ 499 deve receber 10%, enquanto R$ 500 e R$ 501 devem receber 20%.
    Esses testes verificam se a mudança de regra está funcionando corretamente.
    */

    /*
    13. Testar apenas uma compra de R$ 200 seria suficiente?
    Não. O valor de R$ 200 testa apenas a regra de 10% de desconto.
    É necessário testar valores sem desconto, valores próximos aos limites,
    valores com 20% de desconto e também valores inválidos.
    */
});


describe("Testes da função classificarCliente", () => {

    test("deve classificar como Bronze uma compra de R$ 500", () => {
        expect(classificarCliente(500)).toBe("Bronze");
    });

    test("deve classificar como Bronze uma compra de R$ 999,99", () => {
        expect(classificarCliente(999.99)).toBe("Bronze");
    });

    test("deve classificar como Prata uma compra de R$ 1000", () => {
        expect(classificarCliente(1000)).toBe("Prata");
    });

    test("deve classificar como Prata uma compra de R$ 4999,99", () => {
        expect(classificarCliente(4999.99)).toBe("Prata");
    });

    test("deve classificar como Ouro uma compra de R$ 5000", () => {
        expect(classificarCliente(5000)).toBe("Ouro");
    });

    test("deve classificar como Ouro uma compra de R$ 10000", () => {
        expect(classificarCliente(10000)).toBe("Ouro");
    });

    test("deve gerar erro para valor negativo", () => {
        expect(() => classificarCliente(-100))
            .toThrow("Valor inválido");
    });

   
    /*Justificativa 1: O valor de R$ 999,99 foi escolhido porque é o último valor que deve ser classificado como Bronze.*/
    

    /*Justificativa 2: O valor de R$ 1000 foi escolhido porque é o início da classificação Prata.*/

    /* Justificativa 3: O valor de R$ 5000 foi escolhido porque é o início da classificação Ouro.*/
});



