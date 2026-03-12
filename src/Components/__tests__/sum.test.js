import { sum } from "../sum";
test("Sum function should give the sum of two numbers",()=>{
    const result = sum(4,4);
    expect(result).toBe(8);
})