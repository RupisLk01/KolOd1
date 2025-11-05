function oblicz() {
    const dystans = parseFloat(document.getElementById('dystans').value);
    const spalanie = parseFloat(document.getElementById('spalanie').value);
    if (isNaN(dystans) || isNaN(spalanie) || dystans <= 0 || spalanie <= 0) {
        document.getElementById('wynik').innerText = "Podaj poprawne dane!";
        return;
    }
    const litry = Math.round((dystans * spalanie) / 100);
    document.getElementById('wynik').innerText = `Potrzebujesz: ${litry} litrów paliwa`;
}