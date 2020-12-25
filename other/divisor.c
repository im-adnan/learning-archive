/* Program for fiding the divisors of given number*/
#include <stdio.h>
main()
{
	int num,i;
	printf("Enter the number\n");
	scanf("%d",&num);
	for(i=1;i<=num;i++)
{
	if(num%i==0)
	printf(" %d",i);
	
	}	
	
	
	
	
	
}
