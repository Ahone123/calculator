function addValue(values) {
    document.getElementById('display').value += values
}
function clearValue(values) {
    document.getElementById('display').value = '';
}
function evalValue() {
    try {
        const express = document.getElementById('display').value;

        if (!express) {
            alert('please enter values')
            return
        }
        const result = eval(document.getElementById('display').value);
        document.getElementById('display').value = result;

    } catch {
        document.getElementById('display').value = 'syntax error';
    }
}