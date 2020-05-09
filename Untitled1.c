#include<stdio.h>
void main()
{
int n, i, pos=0, array[10];
printf("\n Enter the decimal number... ");
scanf("%d",&n);
while(n>15)
{
array[pos++]=n%16;
n=n/16;
}
array[pos]=n;
printf("\n Converted Hexadecimal Number = ");
for(i=pos;i>=0;i--)
{
if(array[i] == 10)
printf("A");
else
if(array[i] == 11)
printf("B");
else
if(array[i] == 12)
printf("C");
else
if(array[i] == 13)
printf("D");
else
if(array[i] == 14)
printf("E");
else
if(array[i] == 15)
printf("F");
else
printf("%d",array[i]);
}
}
