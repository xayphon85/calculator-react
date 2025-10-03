import React, { useState } from "react";
import Button from "./Button";

export default function App() {
  const [input, setInput] = useState("");

  const isOperator = (ch) => ["+", "-", "*", "/", "%", "±"].includes(ch);

  const handleClick = (value) => {
    setInput((prev) => {
      let cur = prev === "Error" && value !== "AC" ? "" : prev;

      // Clear all
      if (value === "AC") return "";

      // Delete last character
      if (value === "⌫") return cur.slice(0, -1);

      // Evaluate expression
      if (value === "=") {
        if (!cur) return "";

        // Handle ± as binary operator producing two results
        if (cur.includes("±")) {
          const parts = cur.split("±");
          if (parts.length === 2) {
            try {
              // Replace ÷ and × in parts
              const aStr = parts[0].replace(/÷/g, "/").replace(/×/g, "*");
              const bStr = parts[1].replace(/÷/g, "/").replace(/×/g, "*");

              const a = eval(aStr);
              const b = eval(bStr);

              const plusResult = a + b;
              const minusResult = a - b;

              return `${plusResult} or ${minusResult}`;
            } catch {
              return "Error";
            }
          } else {
            return "Error"; // invalid multiple ±
          }
        }

        // Replace % with /100 and ÷, × with / and * for eval
        let expression = cur
          .replace(/%/g, "/100")
          .replace(/÷/g, "/")
          .replace(/×/g, "*");

        // Remove trailing operators
        while (
          expression.length &&
          isOperator(expression[expression.length - 1])
        ) {
          expression = expression.slice(0, -1);
        }

        try {
          return String(eval(expression));
        } catch {
          return "Error";
        }
      }

      // Prevent multiple operators in a row (except minus can be after operator)
      if (isOperator(value)) {
        if (!cur) {
          // allow minus at start only
          return value === "-" ? "-" : "";
        }
        const last = cur[cur.length - 1];
        if (isOperator(last)) {
          // Replace last operator with new one
          return cur.slice(0, -1) + value;
        }
        return cur + value;
      }

      // Prevent multiple dots in same number segment
      if (value === ".") {
        const match = cur.match(/(\d*\.?\d*)$/);
        const lastChunk = match ? match[0] : "";
        if (lastChunk.includes(".")) return cur; // already has dot
        if (!lastChunk) return cur + "0.";
        return cur + ".";
      }

      // Append numbers or others
      return cur + value;
    });
  };

  const buttons = [
    { label: "⌫", variant: "func" },
    { label: "AC", variant: "func" },
    { label: "%", variant: "func" },
    { label: "±", variant: "func" }, // binary operator ±
    { label: "7", variant: "num" },
    { label: "8", variant: "num" },
    { label: "9", variant: "num" },
    { label: "÷", variant: "op" },
    { label: "4", variant: "num" },
    { label: "5", variant: "num" },
    { label: "6", variant: "num" },
    { label: "×", variant: "op" },
    { label: "1", variant: "num" },
    { label: "2", variant: "num" },
    { label: "3", variant: "num" },
    { label: "-", variant: "op" },
    { label: "0", variant: "num" },
    { label: ".", variant: "num" },
    { label: "=", variant: "op" },
    { label: "+", variant: "op" },
  ];

  return (
  <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
     <div className="flex justify-center items-center min-h-screen bg-gray-300 left-20 right-20 px-20">

      <div className="bg-gray-900 rounded-3xl p-6 w-[320px] shadow-lg">
        <div className="text-right text-white text-4xl mb-6 min-h-[50px] overflow-x-auto bg-gray-600">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {buttons.map(({ label, variant }) => (
            <Button key={label} value={label} onClick={handleClick} variant={variant} />
          ))}
        </div>
      </div>
    </div>
      
  </div>
  );
}
