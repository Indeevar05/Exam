"use client";

import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

export function CalculatorModal({ onClose }: { onClose: () => void }) {
  const [display, setDisplay] = useState("0");
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // Dragging state
  const modalRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Center it initially
  useEffect(() => {
    if (typeof window !== "undefined") {
      setPosition({
        x: window.innerWidth / 2 - 144, // 288px width / 2
        y: window.innerHeight / 2 - 220,
      });
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
    if (modalRef.current) {
        modalRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    if (modalRef.current) {
        modalRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const inputDigit = (digit: string) => {
    if (waitingForNewValue) {
      setDisplay(digit);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const inputDot = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clearAll = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const clearEntry = () => {
    setDisplay("0");
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (prevValue == null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const currentValue = prevValue || 0;
      let newValue = 0;
      
      switch(operator) {
        case '+': newValue = currentValue + inputValue; break;
        case '-': newValue = currentValue - inputValue; break;
        case '*': newValue = currentValue * inputValue; break;
        case '/': newValue = currentValue / inputValue; break;
        case '=': newValue = inputValue; break;
      }
      
      setPrevValue(newValue);
      setDisplay(String(newValue));
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  const Button = ({ children, onClick, className = "" }: any) => (
    <button
      onClick={onClick}
      className={`bg-[#4F46E5] hover:bg-[#4338CA] active:bg-[#3730A3] text-white text-lg font-semibold transition-colors rounded-[30px] flex items-center justify-center select-none ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div 
      ref={modalRef}
      className="fixed z-[200] w-72 bg-white border border-gray-300 rounded-[20px] flex flex-col overflow-hidden"
      style={{ left: position.x, top: position.y }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Draggable Header */}
      <div 
        className="bg-gray-100 text-gray-700 flex justify-between items-center px-4 py-3 cursor-grab active:cursor-grabbing select-none border-b border-gray-200"
        onPointerDown={handlePointerDown}
      >
        <span className="text-sm font-bold tracking-wide">Calculator</span>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full p-1 transition-colors"
          onPointerDown={(e) => e.stopPropagation()} 
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Calculator Body */}
      <div className="p-5 bg-white space-y-4">
        {/* Screen */}
        <div className="bg-gray-50 border border-gray-200 rounded-[15px] px-4 py-3 text-right text-3xl font-mono tracking-wider overflow-hidden text-gray-800">
          {display}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-2 h-72">
          <Button onClick={clearEntry} className="bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-600 border border-gray-200 col-span-2">CE</Button>
          <Button onClick={clearAll} className="bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-600 border border-gray-200 col-span-2">C</Button>
          
          <Button onClick={() => inputDigit("7")}>7</Button>
          <Button onClick={() => inputDigit("8")}>8</Button>
          <Button onClick={() => inputDigit("9")}>9</Button>
          <Button onClick={() => performOperation("/")} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 active:bg-indigo-200 font-bold">÷</Button>
          
          <Button onClick={() => inputDigit("4")}>4</Button>
          <Button onClick={() => inputDigit("5")}>5</Button>
          <Button onClick={() => inputDigit("6")}>6</Button>
          <Button onClick={() => performOperation("*")} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 active:bg-indigo-200 font-bold">×</Button>
          
          <Button onClick={() => inputDigit("1")}>1</Button>
          <Button onClick={() => inputDigit("2")}>2</Button>
          <Button onClick={() => inputDigit("3")}>3</Button>
          <Button onClick={() => performOperation("-")} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 active:bg-indigo-200 font-bold">−</Button>
          
          <Button onClick={() => inputDigit("0")} className="col-span-2">0</Button>
          <Button onClick={inputDot} className="font-bold">.</Button>
          <Button onClick={() => performOperation("+")} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 active:bg-indigo-200 font-bold">+</Button>
          
          <Button onClick={() => performOperation("=")} className="col-span-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold">=</Button>
        </div>
      </div>
    </div>
  );
}
