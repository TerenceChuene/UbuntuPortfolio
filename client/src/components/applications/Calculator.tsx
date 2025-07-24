import { useState } from "react";
import { Calculator as CalcIcon, Delete } from "lucide-react";

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNext, setWaitingForNext] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNext) {
      setDisplay(num);
      setWaitingForNext(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operation) {
      const currentValue = previousValue || '0';
      const newValue = calculate(parseFloat(currentValue), inputValue, operation);
      
      setDisplay(String(newValue));
      setPreviousValue(String(newValue));
    }

    setWaitingForNext(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(parseFloat(previousValue), inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNext(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNext(false);
  };

  const inputDecimal = () => {
    if (waitingForNext) {
      setDisplay('0.');
      setWaitingForNext(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  const handleButtonClick = (value: string) => {
    switch (value) {
      case 'C':
        clear();
        break;
      case '±':
        setDisplay(String(-parseFloat(display)));
        break;
      case '%':
        setDisplay(String(parseFloat(display) / 100));
        break;
      case '=':
        performCalculation();
        break;
      case '.':
        inputDecimal();
        break;
      case '+':
      case '-':
      case '×':
      case '÷':
        inputOperation(value);
        break;
      default:
        inputNumber(value);
        break;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <CalcIcon size={20} />
          <span className="font-medium">Calculator</span>
        </div>
        <button 
          onClick={clear}
          className="p-1 hover:bg-gray-700 rounded"
          title="Clear All"
        >
          <Delete size={16} />
        </button>
      </div>

      {/* Display */}
      <div className="p-6 bg-black text-right">
        <div className="text-3xl font-mono min-h-[3rem] flex items-center justify-end overflow-hidden">
          {display}
        </div>
        {operation && previousValue && (
          <div className="text-sm text-gray-400 mt-1">
            {previousValue} {operation}
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-4 gap-2 h-full">
          {buttons.flat().map((button, index) => {
            const isOperator = ['+', '-', '×', '÷', '='].includes(button);
            const isFunction = ['C', '±', '%'].includes(button);
            const isZero = button === '0';
            
            return (
              <button
                key={index}
                onClick={() => handleButtonClick(button)}
                className={`
                  rounded-lg font-semibold text-lg transition-all duration-150 hover:brightness-110 active:scale-95
                  ${isZero ? 'col-span-2' : ''}
                  ${isOperator && button !== '=' 
                    ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                    : isFunction 
                    ? 'bg-gray-600 hover:bg-gray-500 text-white'
                    : button === '='
                    ? 'bg-orange-500 hover:bg-orange-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }
                  ${operation === button && !waitingForNext ? 'ring-2 ring-white' : ''}
                `}
              >
                {button}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}