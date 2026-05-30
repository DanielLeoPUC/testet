const formulario = document.getElementById('form-iffr');

formulario.addEventListener('submit', function (e) {
    e.preventDefault();
    calculaIrrf();
});

function calculaIrrf() {

    const salarioBruto = parseFloat(document.getElementById('salarioBruto').value.trim());
    const numDep = parseInt(document.getElementById('numDependentes').value.trim());
    const contPrevidenciaria = parseFloat(document.getElementById('contPrevidenciaria').value.trim());


    if (isNaN(salarioBruto) || isNaN(numDep) || isNaN(contPrevidenciaria)) {
        alert("Preencha todos os campus com valores válidos!");
        return;
    }
    if (salarioBruto < 0 || numDep < 0 || contPrevidenciaria < 0) {
        alert("Os valores não podem ser negativos.");
        return;
    }

    const baseCalculo = salarioBruto - contPrevidenciaria - (numDep * 189.59);

    let aliquota = 0;
    let deducao = 0;

    if (baseCalculo <= 2259.20) {
        aliquota = 0;
        deducao = 0;
    }
    else if (baseCalculo <= 2826.65) {
        aliquota = 0.075;
        deducao = 169.44;
    }
    else if (baseCalculo <= 3751.05) {
        aliquota = 0.15;
        deducao = 381.44;
    }
    else if (baseCalculo <= 4664.68) {
        aliquota = 0.225;
        deducao = 662.77;
    }
    else {
        aliquota = 0.275;
        deducao = 896.00;
    }

    let irrf = (baseCalculo * aliquota) - deducao;

    if (irrf < 0) {
        irrf = 0;
    }

    document.getElementById("valorIrrf").innerHTML =
        `IRRF: R$ ${irrf.toFixed(2)}`;
}

function limparCampos() {
    document.getElementById('salarioBruto').value = '';
    document.getElementById('numDependentes').value = '';
    document.getElementById('contPrevidenciaria').value = '';

    document.getElementById('valorIrrf').textContent = '--';
}