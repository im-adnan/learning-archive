/* Program for calculating income tax*/

#include<stdio.h>
int main()
{
	float income,tax;
	printf("Enter Income\n");
	scanf("%f",&income);
    if(income<=5000)
	{
		tax=income*0;
		printf("Tax amount =%fUS$",tax);
	}
	else if(income<=10000)
	{
		tax=income*0.10;
		printf("Tax amount is =%fUS$",tax);
	}
	else if(income<=20000)
	{
		tax=income*0.15;
		printf("Tax amount is =%fUS$",tax);

	}
	else
	{
			tax=income*0.20;
		printf("Tax amount is=%fUS$",tax);
}
return 0;
}
