/* Write a program to find the armstrong number between 0 to 999*/
#include <stdio.h>
#include <math.h>
int main()
{
 int fir_dg,sec_dg,thir_dg,i,num,temp;
 printf("Armstrong number between 0 to 999 are\n");
 for(i=0;i<=999;i++)
 {
 	fir_dg=i/100;
 	thir_dg=i%10;
 	temp=i/10;
 	sec_dg=temp%10;
 	num=pow(fir_dg,3)+pow(sec_dg,3)+pow(thir_dg,3);
 		if(i==num)

		printf("\n Number=%d",num);
 }




}
