import React from "react";
import { useEffect, useState } from "react";

export default function useEffectHokkExample() {
  let [num1, setNum1] = useState(1);
  let [num2, setNum2] = useState(2);
  let [num3, setNum3] = useState(3);

  useEffect(() => {
    console.log("useEffect Without Dependency is called"); // this useEffect call Setup function every time when state changed
  });
  useEffect(() => {
    console.log("useEffect Without Dependency is called"); // this useEffect called Setyp funtion only  one time when component has been mounted
  }, []);
  useEffect(() => {
    console.log("useEffect Without Dependency is called"); // this useEffect call Setup function every time when num1 and num2 has been updated
  }, [num1, num3]);

  return (
    <>
      <h1>useEffect Hook Example</h1>
      <h2>
        num1 = {num1} | num2 = {num2} | num3 = {num3}{" "}
      </h2>
      <button onClick={() => setNum1(num1 + 1)}>increment num1</button>
      <button onClick={() => setNum2(num2 + 1)}>increment num2</button>
      <button onClick={() => setNum3(num3 + 1)}>increment num3</button>
    </>
  );
}
