#include<stdio.h>
 int main()
 {
 int dividend, divisor, remainder;

 printf("Enter dividend: ");
 scanf("%d", &dividend);
 printf("Enter divisor: ");
 scanf("%d", &divisor);

 // calculating modulus
 remainder = dividend % divisor;

 printf("%d",remainder);
 return 0;
  }
