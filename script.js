document.addEventListener('DOMContentLoaded', () => {
  
    const colorCodes = {
        black:  { value: 0, multiplier: 1, tolerance: null, tcr: 250 },
        brown:  { value: 1, multiplier: 10, tolerance: 1, tcr: 100 },
        red:    { value: 2, multiplier: 100, tolerance: 2, tcr: 50 },
        orange: { value: 3, multiplier: 1000, tolerance: null, tcr: 15 },
        yellow: { value: 4, multiplier: 10000, tolerance: null, tcr: 25 },
        green:  { value: 5, multiplier: 100000, tolerance: 0.5, tcr: 20 },
        blue:   { value: 6, multiplier: 1000000, tolerance: 0.25, tcr: 10 },
        violet: { value: 7, multiplier: 10000000, tolerance: 0.1, tcr: 5 },
        gray:   { value: 8, multiplier: 1, tolerance: 0.05, tcr: 1 }, 
        white:  { value: 9, multiplier: 1, tolerance: null, tcr: null },
        gold:   { value: null, multiplier: 0.1, tolerance: 5, tcr: null },
        silver: { value: null, multiplier: 0.01, tolerance: 10, tcr: null },
        none:   { value: null, multiplier: null, tolerance: 20, tcr: null }
    };

    const colorMap = {
        black: '#000000', brown: '#a52a2a', red: '#ff0000', orange: '#ffa500',
        yellow: '#ffff00', green: '#008000', blue: '#0000ff', violet: '#ee82ee',
        gray: '#808080', white: '#ffffff', gold: '#ffd700', silver: '#c0c0c0', none: '#e0e0e0'
    };

    
    const digitColors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
    const multiplierColors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white', 'gold', 'silver'];
    const toleranceColors = ['brown', 'red', 'green', 'blue', 'violet', 'gray', 'gold', 'silver', 'none'];
    const tcrColors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray'];

  
    const bandSelectors = document.querySelectorAll('input[name="band-type"]');
    const resistorBandsContainer = document.getElementById('resistor-bands');
    const resultText = document.getElementById('result-text');
    
  
    function setupCalculator() {
        const bands = parseInt(document.querySelector('input[name="band-type"]:checked').value);
        resistorBandsContainer.innerHTML = ''; 

        let bandOptions = [];
        if (bands === 4) {
            bandOptions = [digitColors, digitColors, multiplierColors, toleranceColors];
        } else if (bands === 5) {
            bandOptions = [digitColors, digitColors, digitColors, multiplierColors, toleranceColors];
        } else {
            bandOptions = [digitColors, digitColors, digitColors, multiplierColors, toleranceColors, tcrColors];
        }
        
        bandOptions.forEach((options, index) => {
            createBand(index + 1, options);
        });
        
        calculateAndDisplay();
    }

  function createBand(bandNumber, colorOptions) {
    const container = document.createElement('div');
    container.className = 'band-container';

    const label = document.createElement('label');
    label.textContent = `แถบ ${bandNumber}`;
    
    const select = document.createElement('select');
    select.className = 'color-select';
    select.id = `band${bandNumber}`;
    
   
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = '-- เลือกสี --';
    defaultOption.selected = true;
    select.appendChild(defaultOption);

  
    colorOptions.forEach(color => {
        const option = document.createElement('option');
        option.value = color;
        option.textContent = color.charAt(0).toUpperCase() + color.slice(1);
        select.appendChild(option);
    });

    container.appendChild(label);
    container.appendChild(select);
    resistorBandsContainer.appendChild(container);
    
   
    select.addEventListener('change', () => {
        select.style.backgroundColor = colorMap[select.value] || '#ffffff';
        calculateAndDisplay();
    });

  
    select.style.backgroundColor = '#ffffff';
}

    
    function calculateAndDisplay() {
        const bands = parseInt(document.querySelector('input[name="band-type"]:checked').value);
        let significantDigits = '';
        
        if (bands === 4) {
            significantDigits = `${colorCodes[document.getElementById('band1').value].value}${colorCodes[document.getElementById('band2').value].value}`;
        } else {
            significantDigits = `${colorCodes[document.getElementById('band1').value].value}${colorCodes[document.getElementById('band2').value].value}${colorCodes[document.getElementById('band3').value].value}`;
        }

        const multiplierBand = (bands === 4) ? 'band3' : 'band4';
        const toleranceBand = (bands === 4) ? 'band4' : 'band5';
        
        const multiplier = colorCodes[document.getElementById(multiplierBand).value].multiplier;
        const tolerance = colorCodes[document.getElementById(toleranceBand).value].tolerance;

        const baseResistance = parseInt(significantDigits) * multiplier;
        
        let result = `ค่าความต้านทาน: ${formatOhms(baseResistance)} Ω ±${tolerance}%`;

        if (bands === 6) {
            const tcr = colorCodes[document.getElementById('band6').value].tcr;
            result += `, TCR: ${tcr} ppm/°C`;
        }

        resultText.textContent = result;
    }

    function formatOhms(ohms) {
        if (ohms >= 1e9) {
            return (ohms / 1e9) + ' G';
        }
        if (ohms >= 1e6) {
            return (ohms / 1e6) + ' M';
        }
        if (ohms >= 1e3) {
            return (ohms / 1e3) + ' k';
        }
        return ohms;
    }


    bandSelectors.forEach(selector => {
        selector.addEventListener('change', setupCalculator);
    });

    setupCalculator();
});