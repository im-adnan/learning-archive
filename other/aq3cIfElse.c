#include <stdio.h>
 int main()
 {
 int num,r1,r2;
 printf("Enter a number:");
 scanf("%d",&num);
 if(num%2==0)
 {
 r1=num/2;
 printf("result=%d",r1);
 }
 else
 {
 r2=num*3;
 printf("result=%d",r2);
 }
 return 0;
 }