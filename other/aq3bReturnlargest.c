#include <stdio.h>
 int main()
 {
 float a, b,n;
 printf("Enter First numbers: ");
 scanf("%f", &a);
 printf("Enter Second numbers: ");
 scanf("%f", &b);

 //Calculating
 if(a>b)
 printf("largest input = %f\n", a);
 else
 printf("largest input=%f\n", b);
 return 0;
 }