(() => {
  const input = document.getElementById('arabic-number');
  const output = document.getElementById('maya-output');

  function makeDigit(value) {
    const digit = document.createElement('div');
    digit.className = 'maya-digit';

    // In Maya numerals, zero is represented by a shell.
    if (value === 0) {
      const shell = document.createElement('span');
      shell.className = 'maya-shell';
      shell.setAttribute('aria-label', 'zero');
      digit.appendChild(shell);
      return digit;
    }

    const dots = value % 5;
    const bars = Math.floor(value / 5);

    if (dots > 0) {
      const row = document.createElement('div');
      row.className = 'dot-row';
      for (let i = 0; i < dots; i++) {
        const dot = document.createElement('span');
        dot.className = 'maya-dot';
        row.appendChild(dot);
      }
      digit.appendChild(row);
    }

    for (let i = 0; i < bars; i++) {
      const bar = document.createElement('span');
      bar.className = 'maya-bar';
      digit.appendChild(bar);
    }

    return digit;
  }

  function toMaya(number) {
    if (number === 0n) return [0];
    const digits = [];
    while (number > 0n) {
      digits.push(Number(number % 20n));
      number /= 20n;
    }
    return digits; // Least-significant place first.
  }

  function render() {
    const raw = input.value.trim();
    output.replaceChildren();

    if (!/^\d+$/.test(raw)) {
      output.setAttribute('aria-label', 'Enter a whole number to see its Maya numeral');
      return;
    }

    const number = BigInt(raw);
    const digits = toMaya(number);
    digits.forEach(value => output.appendChild(makeDigit(value)));
    output.setAttribute('aria-label', `Maya numeral for ${number.toString()}`);
  }

  input.addEventListener('input', render);
  render();
})();
