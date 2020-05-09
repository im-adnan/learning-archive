#include<stdio.h>
#include<math.h>

float f(float x)
 {
  return (x*x*x-4*x+1);
 }
float df(float x)
{
 return 3*x*x-4;
}


void main()
{

int itr, maxmitr;
float h,x0,x1,allerr;
printf("\n Enter the value of x0 allowed error and maximum iteration:\n");
scanf("%f %f %d", &x0,&allerr,&maxmitr);

for(itr=1; itr<=maxmitr; itr++)
{ 
 h=f(x0)/df(x0);
 x1= x0-h;
 printf("At iteration  no. %3d, x=%9.6f\n",itr,x1);
 if(fabs(h)<allerr) 
  {
  
  printf("Root after %3d iteration is = %8.6f\n", itr,x1);
  return 0;
 }
 x= x1;
}

printf("The Required solution doesn't converge or iterations are insufficient\n");
 return 1;
}
