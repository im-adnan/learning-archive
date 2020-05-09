#include<stdio.h>
#include<math.h>

float f(float x)
 {
  return (x*x*x+4*x*x-10);
 }
void bisection ( float *x,float a,float b,int *itr)
 {
  *x = (a+b)/2;
  ++(*itr);
  printf("Iteration no. %3d x= %7.5f\n", *itr, *x);
 }

void main()
{

int itr = 0, maxmitr;
float x,a,b,allow_err,x1;
printf("\n Enter the value of a, b, allowed error and maximum iteration:\n");
scanf("%f %f %f %d", &a,&b,&allow_err,&maxmitr);
bisection(&x,a,b,&itr);

do
{
  if(fun(a)*fun(x)<0)
  b= x; 
  else
  a=x;
 bisection(&x1,a,b,&itr);
 if(fabs(x1-x)< allow_err)
 {
  printf("Root after %d iteration is = %6.4f\n", itr,x1);
  return 0;
 }
 x= x1;
}
while(itr<maxmitr);
printf("Solution doesn't coverage or iteration not sufficient:\n");
 return 1;
}
