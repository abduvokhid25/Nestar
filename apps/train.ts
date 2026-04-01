function reduceNestedArray(arr: any[]): number {
  return arr.reduce((sum: number, item: any) => {
    return sum + (Array.isArray(item) ? reduceNestedArray(item) : item);
  }, 0);
}

const result = reduceNestedArray([1, [1, 2, [4]]]);
console.log(result);