
const  classifyTriangle  = require('./classifyTriangle');

describe('classifyTriangle: Required input conditions -  See readme for more details', () => {
    test('should classify an Equilateral triangle', () => {
      expect(classifyTriangle(10, 10, 10)).toBe('Equilateral');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });   
     test('should not classify an Equilateral triangle', () => {
      expect(classifyTriangle(0, 0, 0)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });    
    test('should classify an Equilateral triangle', () => {
      expect(classifyTriangle(1, 1, 1)).toBe('Equilateral');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });    
    test('should classify an Equilateral triangle', () => {
      expect(classifyTriangle(200, 200, 200)).toBe('Equilateral');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });    
    test('should classify an Equilateral triangle', () => {
      expect(classifyTriangle(201, 201, 201)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Isosceles triangle', () => {
      expect(classifyTriangle(10, 10, 10)).toBe('Equilateral');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should return error for invalid inputs', () => {
      expect(classifyTriangle(10, 0, 10)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should return error for invalid inputs', () => {
      expect(classifyTriangle(10, 10, 0)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should return error for invalid inputs', () => {
      expect(classifyTriangle(0, 10, 10)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Isosceles triangle', () => {
      expect(classifyTriangle(10, 5, 10)).toBe('Isosceles');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Isosceles triangle', () => {
      expect(classifyTriangle(5, 10, 10)).toBe('Isosceles');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });  
    test('should classify an Isosceles triangle', () => {
      expect(classifyTriangle(10, 10, 5)).toBe('Isosceles');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });  
    test('should classify an Isosceles triangle', () => {
      expect(classifyTriangle(6, 6, 11)).toBe('Isosceles');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Scalene triangle', () => {
      expect(classifyTriangle(10, 12, 13)).toBe('Scalene');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Scalene triangle', () => {
      expect(classifyTriangle(12, 13, 10)).toBe('Scalene');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });    
    test('should classify an Scalene triangle', () => {
      expect(classifyTriangle(12, 10, 13)).toBe('Scalene');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should classify an Scalene triangle', () => {
      expect(classifyTriangle(13, 12, 10)).toBe('Scalene');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should return "Not a Triangle" for invalid triangle sides', () => {
      expect(classifyTriangle(1, 100, 200)).toBe('Not a Triangle');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });  
    test('should return "Not a Triangle" for invalid triangle sides', () => {
      expect(classifyTriangle(1, 100, 201)).toBe('Error: Input conditions C1, C2, or C3 failed.');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
    test('should return "Not a Triangle" for invalid triangle sides', () => {
      expect(classifyTriangle(1, 2, 3)).toBe('Not a Triangle');
      // add more test cases based on your requirements and Boundary Value Analysis + Equivalence Partitioning
    });
  });
  