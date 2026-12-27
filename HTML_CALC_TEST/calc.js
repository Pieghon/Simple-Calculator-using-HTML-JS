function calc() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const opchoice = document.getElementById("opchoice").value;

    let answer;

    switch(opchoice) {
        case "+":
            answer = num1 + num2;
            break;

        case "-":
            answer = num1 - num2;
            break;

        case "*":
            answer = num1 * num2;
            break;

        case "/":
            answer = num1 / num2;
            break;

        default:
            answer = "Invalid operation!";
    }

    document.getElementById("result").textContent = answer;
}