#include<stdio.h>
//Global array declaration
int list[]={ 85, 45, 70, 30, 25, 35, 40, 5, 10, 17 };
void main()
{
int i, len, max;
len=(sizeof(list)/sizeof(int));
max = list[0];
for(i=1;i<len;i++)
{
if(max < list[i]) 
max = list[i];
}
printf("\n Largest Number = %d",max);
}