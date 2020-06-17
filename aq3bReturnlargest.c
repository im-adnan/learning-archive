#include <stdio.h>
 int main()
 {
 float a, b,n;
 printf("Enter two numbers: ");
 scanf("%f %f", &a, &b);

 //Calculating
 if(a>b)
 printf("largest input=%f", a);
 else
 printf("largest input=%f", b);
 return 0;
 }