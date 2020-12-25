#include <stdio.h>
#include <math.h>
int main()
{
double sum,x,term,y;
int i,n;

printf("\n Enter the value of x in degrees: ");
scanf("%lf",&x);
y=x;
x=x*3.1415932/180;

printf("\n Enter the number of terms: ");
scanf("%d",&n);
printf("\n The built sin(%lf) is %lf",y,sin(x));
sum=x;
term=x;
for(i=1;i<n;i++)
{
term=(-1)*term*x*x/((2*i)*(2*i+1));
sum=sum+term;
}
printf("\n The sin(%lf) calculated by program is %lf",y,sum);
printf("\n The error difference=%f",sin(x)-sum);
return 0;
}